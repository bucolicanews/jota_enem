/// <reference types="https://esm.sh/v135/@supabase/functions-js@2.4.1/src/edge-runtime.d.ts" />

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';
import { xml2js } from 'https://cdn.skypack.dev/xml-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface FeedItem {
  title: string;
  link: string;
  pubDate: Date;
  description: string;
  thumbnailUrl?: string;
  source: string;
  type: 'news' | 'video';
}

async function fetchAndProcessFeed(url: string, type: 'news' | 'video'): Promise<FeedItem[]> {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!response.ok) {
      console.error(`Failed to fetch ${type} feed:`, response.statusText);
      return [];
    }
    const xmlText = await response.text();
    const result: any = xml2js(xmlText, { compact: true });
    
    const items = result?.rss?.channel?.item;
    if (!Array.isArray(items)) return [];

    return items.map((item: any): FeedItem | null => {
      const title = item.title?._text;
      const link = item.link?._text;
      if (!title || !link) return null;

      const pubDate = item.pubDate?._text ? new Date(item.pubDate._text) : new Date();
      const description = item.description?._cdata || item.description?._text || '';

      if (type === 'video') {
        const mediaGroup = item['media:group'];
        const videoDescription = mediaGroup?.['media:description']?._text || description;
        const thumbnailUrl = mediaGroup?.['media:thumbnail']?._attributes?.url || undefined;
        return { title, link, pubDate, description: videoDescription, thumbnailUrl, source: 'YouTube', type: 'video' };
      } else {
        return { title, link, pubDate, description, source: item.source?._text || 'Google Notícias', type: 'news' };
      }
    }).filter((item): item is FeedItem => item !== null);
  } catch (error) {
    console.error(`Error processing ${type} feed from ${url}:`, error);
    return [];
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const serviceClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } }
    );

    const googleNewsUrl = 'https://news.google.com/rss/search?q=ENEM&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    const youtubeUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-p-gS-g_c_UNtLsy2I7-SQ';

    const [newsItems, videoItems] = await Promise.all([
      fetchAndProcessFeed(googleNewsUrl, 'news'),
      fetchAndProcessFeed(youtubeUrl, 'video'),
    ]);

    const combinedItems = [...newsItems, ...videoItems];
    if (combinedItems.length === 0) {
      return new Response(JSON.stringify({ newItemsAdded: 0, message: "No items fetched from sources." }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200,
      });
    }

    const { data: existingLinks, error: selectError } = await serviceClient
      .from('news_items')
      .select('link')
      .in('link', combinedItems.map(item => item.link));

    if (selectError) throw selectError;

    const existingLinkSet = new Set(existingLinks.map(item => item.link));
    const newItemsToInsert = combinedItems.filter(item => !existingLinkSet.has(item.link));

    if (newItemsToInsert.length > 0) {
      const { error: insertError } = await serviceClient
        .from('news_items')
        .insert(newItemsToInsert.map(item => ({
          title: item.title,
          link: item.link,
          pub_date: item.pubDate.toISOString(),
          description: item.description,
          thumbnail_url: item.thumbnailUrl,
          source: item.source,
          type: item.type,
        })));

      if (insertError) throw insertError;
    }

    return new Response(JSON.stringify({ newItemsAdded: newItemsToInsert.length }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500,
    });
  }
});