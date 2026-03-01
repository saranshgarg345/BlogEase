import { Client, Account, ID,TablesDB,Storage,Query } from "appwrite";
import config from "../config/config";

export class Service {
    client = new Client();
    tables;
    bucket;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)
        this.tables = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title,slug,content,featuredImage,status,userId}) {
        try {
            return await this.tables.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
                data:{title,content,featuredImage,status,userId}
        });
        } catch (error) {
            console.log(error)
        }
    }

    async updatePost(slug,{title,content,featuredImage,status}) {
        try {
            return await this.tables.updateRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status
                }
            })
        } catch (error) {
            console.log(error)
        }
    }

    async deletePost(slug) {
        try {
            await this.tables.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
            })
            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async getPost(slug) {
        try {
            return await this.tables.getRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
            })
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async getPosts(queries=[Query.equal("status","active")]) {
        try {
            return await this.tables.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                queries:queries
            })
        } catch (error) {
            console.log(error)
        }
    }

    async uploadFile(file) {
        try {
            return await this.bucket.createFile({
                bucketId:config.appwriteBucketId,
                fileId:ID.unique(),
                file:file
            })
        } catch (error) {
            console.log(error)
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                bucketId:config.appwriteBucketId,
                fileId:fileId
            })
            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    getFileView(fileId) {
        return this.bucket.getFileView({
            bucketId:config.appwriteBucketId,
            fileId:fileId
        })
    }

}

const service = new Service();

export default service;