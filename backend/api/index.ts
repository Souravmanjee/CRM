import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import { env } from '../src/config/env.js';

// Connect to database completely independently of express listening
connectDB().catch(console.dir);

// For local development, bind to PORT
if (process.env.NODE_ENV !== 'production') {
    app.listen(env.PORT, () => {
        console.log(`Server is running on port ${env.PORT}`);
    });
}

// For Vercel Serverless (which expects the Express app to be exported directly)
export default app;
