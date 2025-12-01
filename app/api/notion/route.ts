import { NextRequest, NextResponse } from 'next/server';
const { Client } = require('@notionhq/client');
const notion = new Client({ auth: process.env.NOTION_API_TOKEN });

export async function GET(request: NextRequest) {
    try {
        const results = await notion.databases.query({
            database_id: process.env.NOTION_DATABASE_ID,
        })
        console.log(results);
        return NextResponse.json(results);
    } catch (error: any) {
        console.error('Error in GET /api/notion:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch data from Notion' },
            { status: 500 }
        );
    }
}
