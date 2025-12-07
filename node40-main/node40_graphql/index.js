// yarn init
// yarn add express nodemon dotenv 
// yarn add graphql express-graphql

import express from 'express'
import { graphqlHTTP } from 'express-graphql'

import { buildSchema } from 'graphql';

import { PrismaClient } from '@prisma/client';
let prisma = new PrismaClient();


const app = express();

const schemaGraphql = buildSchema(`

        type User {
            id: Int,
            name: String,
            email: String,
            phone: String
        }

        type VideoType {

            type_id: Int,
            type_name: String,
            icon: String
        }

        type Video {
            video_id:      Int            
            video_name:    String       
            thumbnail:     String       
            description:   String         
            views:         Int
            source:        String        
            user_id:       Int
            type_id:       Int

            video_type: VideoType
        }

        type Query {
            demo: [Int],
            getUser: [User],
            getVideo(videoId: Int, name: String): [Video],

        }

        type Mutation {

            createUser: String
        }

      
`)



const resolver = {
    demo: () => {
        return [123, 2, 4, 6]
    },

    getUser: () => {

        let user = {
            id: 123,
            name: "abc",
            email: "abc@gmail.com",
            phone: "090909"
        }

        return [user, user, user]
    },

    getVideo: async (agru) => {
        let { videoId, name } = agru;
        let data = await prisma.video.findMany({
            where: {
                video_id: videoId
            },
            include: {
                video_type: true
            }
        })
        console.log(data)
        return data
    },
    createUser: () => {
        return "Minh123";
    }
}

app.use("/grap", graphqlHTTP({
    schema: schemaGraphql, // định nghĩa các đối tượng, tên hàm của graphql
    rootValue: resolver, // truyền dữ liệu cho các hàm của schema
    graphiql: true // bật tắt UI ở graphql
}))

app.listen(8080)

// yarn add prisma @prisma/client
// yarn prisma init
// update biến .env và file schema.prisma
// database first => yarn prisma db pull
// yarn prisma generate => lam mới lại các đối tượng trong prisma/client
