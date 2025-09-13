/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface YouTubeVideo {
  title: string;
  link: string;
  pub_date: string;
  description: string;
  thumbnail_url: string;
  source: 'YouTube';
  type: 'video';
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const YOUTUBE_API_KEY = Deno.env.get('YOUTUBE_API_KEY');
    if (!YOUTUBE_API_KEY) {
      console.error('Edge Function Error: YOUTUBE_API_KEY is not set in Supabase secrets.');
      throw new Error('YouTube API key is not set in Supabase secrets.');
    }

    const serviceClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } }
    );

    // 1. Fetch latest videos from YouTube API
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=ENEM&type=video&maxResults=25&order=date&key=${YOUTUBE_API_KEY}`;
    const response = await fetch(searchUrl);
    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = `YouTube API error: ${errorData.error?.message || 'Unknown error'}`;
      console.error('Edge Function Error:', errorMessage, 'Status:', response.status);
      throw new Error(errorMessage);
    }
    const searchResult = await response.json();

    const fetchedVideos: YouTubeVideo[] = searchResult.items.map((item: any) => ({
      title: item.snippet.title,
      link: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      pub_date: item.snippet.publishedAt,
      description: item.snippet.description,
      thumbnail_url: item.snippet.thumbnails.high.url,
      source: 'YouTube',
      type: 'video',
    }));

    if (fetchedVideos.length === 0) {
      console.log('Edge Function Info: No new videos found from YouTube API.');
      return new Response(JSON.stringify({ newItemsAdded: 0, message: "No new videos found." }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200,
      });
    }

    // 2. Check which videos already exist in the database
    const videoLinks = fetchedVideos.map(v => v.link);
    const { data: existingVideos, error: selectError } = await serviceClient
      .from('news_items')
      .select('link')
      .in('link', videoLinks);

    if (selectError) {
      console.error('Edge Function Error: Supabase select error:', selectError.message);
      throw selectError;
    }

    const existingLinkSet = new Set(existingVideos.map(v => v.link));
    const newVideosToInsert = fetchedVideos.filter(v => !existingLinkSet.has(v.link));

    // 3. Insert only the new videos
    if (newVideosToInsert.length > 0) {
      const { error: insertError } = await serviceClient
        .from('news_items')
        .insert(newVideosToInsert);

      if (insertError) {
        console.error('Edge Function Error: Supabase insert error:', insertError.message);
        throw insertError;
      }
      console.log(`Edge Function Info: Inserted ${newVideosToInsert.length} new videos.`);
    } else {
      console.log('Edge Function Info: No new videos to insert into the database.');
    }

    return new Response(JSON.stringify({ newItemsAdded: newVideosToInsert.length }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200,
    });

  } catch (error: any) {
    console.error('Edge Function Uncaught Error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500,
    });
  }
});