/// <reference types="https://esm.sh/v135/@supabase/functions-js@2.4.1/src/edge-runtime.d.ts" />

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { xml2js } from 'https://cdn.skypack.dev/xml-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Função para buscar e processar um feed RSS
async function fetchAndProcessFeed(url: string, type: 'news' | 'video') {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!response.ok) {
      console.error(`Failed to fetch ${type} feed:`, response.statusText);
      return [];
    }
    const xmlText = await response.text();
    const result: any = xml2js(xmlText, { compact: true });
    
    const items = result.rss.channel.item;
    if (!items) return [];

    return items.map((item: any) => {
      const title = item.title?._text || 'Sem título';
      const link = item.link?._text || '#';
      const pubDate = item.pubDate?._text ? new Date(item.pubDate._text) : new Date();
      const description = item.description?._cdata || item.description?._text || '';

      if (type === 'video') {
        const mediaGroup = item['media:group'];
        const videoDescription = mediaGroup?.['media:description']?._text || description;
        const thumbnailUrl = mediaGroup?.['media:thumbnail']?._attributes?.url || '';
        return {
          title,
          link,
          pubDate,
          description: videoDescription,
          thumbnailUrl,
          source: 'YouTube',
          type: 'video',
        };
      } else { // news
        return {
          title,
          link,
          pubDate,
          description,
          source: item.source?._text || 'Google Notícias',
          type: 'news',
        };
      }
    }).filter(Boolean);
  } catch (error) {
    console.error(`Error processing ${type} feed from ${url}:`, error);
    return [];
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const googleNewsUrl = 'https://news.google.com/rss/search?q=ENEM&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    const youtubeUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-p-gS-g_c_UNtLsy2I7-SQ'; // Canal Descomplica como exemplo

    const [newsItems, videoItems] = await Promise.all([
      fetchAndProcessFeed(googleNewsUrl, 'news'),
      fetchAndProcessFeed(youtubeUrl, 'video'),
    ]);

    const combinedItems = [...newsItems, ...videoItems];
    
    // Ordenar por data de publicação, mais recentes primeiro
    combinedItems.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

    return new Response(JSON.stringify(combinedItems), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});