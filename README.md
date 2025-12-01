This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and integrated with [Notion API](https://developers.notion.com/) to use Notion as a database.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Notion Integration

#### Step 1: Create a Notion Integration

1. Go to [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click **"+ New integration"**
3. Give it a name (e.g., "My Next.js App")
4. Select the workspace where your database is located
5. Click **"Submit"** to create the integration
6. Copy the **Internal Integration Token** (starts with `secret_`)

#### Step 2: Create a Notion Database

1. In Notion, create a new database (Table view)
2. Add some properties/columns to your database (e.g., Name, Status, Date, etc.)
3. Click the **"..."** menu in the top right of the database
4. Click **"Add connections"** or **"Connections"**
5. Select your integration to connect it to the database

#### Step 3: Get Your Database ID

1. Open your Notion database in a browser
2. Look at the URL: `https://www.notion.so/workspace/DATABASE_ID?v=...`
3. Copy the `DATABASE_ID` (it's a 32-character string, usually with dashes)

#### Step 4: Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and add your credentials:
   ```env
   NOTION_API_KEY=secret_your_integration_token_here
   NOTION_DATABASE_ID=your_database_id_here
   ```

### 3. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You should now see your Notion database data displayed on the page!

## Project Structure

- `lib/notion.ts` - Notion client and helper functions
- `app/api/notion/route.ts` - API routes for CRUD operations
- `components/NotionData.tsx` - React component to display Notion data
- `types/notion.ts` - TypeScript types for Notion API responses

## API Endpoints

- `GET /api/notion` - Fetch all pages from your Notion database
- `POST /api/notion` - Create a new page in your Notion database
- `PATCH /api/notion` - Update an existing page
- `DELETE /api/notion?pageId=...` - Delete (archive) a page

## Example Usage

### Fetching Data

```typescript
const response = await fetch('/api/notion');
const data = await response.json();
```

### Creating a Page

```typescript
const response = await fetch('/api/notion', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    properties: {
      'Name': {
        title: [{ text: { content: 'New Item' } }]
      }
    }
  })
});
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
