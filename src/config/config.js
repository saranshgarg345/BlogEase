const config = {
    appwriteUrl: String(import.meta.env.VITE_MEGABLOG_URL),
    appwriteProjectId: String(import.meta.env.VITE_MEGABLOG_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_MEGABLOG_DATABASE_ID),
    appwriteTableId: String(import.meta.env.VITE_MEGABLOG_TABLE_ID),
    appwriteBucketId: String(import.meta.env.VITE_MEGABLOG_BUCKET_ID),
    tinymceApiKey: String(import.meta.env.VITE_TINYMCE_API_KEY)
}

export default config;