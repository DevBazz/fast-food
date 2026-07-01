import { CreateUserPrams, SignInParams } from "@/type"
import { Account, Avatars, Client, Databases, ID, Query } from "react-native-appwrite"

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    platform: "com.bazz.foodordering",
    databaseId: "6a4433d60001f7e200f2",
    userCollectionId: "user"
}

export const client = new Client()

client
      .setEndpoint(appwriteConfig.endpoint!)
      .setProject(appwriteConfig.projectId!)
      .setPlatform(appwriteConfig.platform)


export const account = new Account(client) 
export const databases = new Databases(client)
const avatars = new Avatars(client)     

export const createUser = async ({name, email, password}: CreateUserPrams) => {
    try {
        const newAccount = await account.create({
            userId: ID.unique(),
            email,
            password,
            name
        })
        if(!newAccount) throw new Error("Error while creating account")

        const session = await SignIn({email, password})

        const avatarUrl = avatars.getInitialsURL(name)

        const newUser = await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            {email, name, accountId: newAccount.$id, avatar: avatarUrl}
        )

        return newUser
    } catch (e) {
        throw new Error(e as string)
    }
}

export const SignIn = async ({email, password}: SignInParams) => {
   try {
     const session = await account.createEmailPasswordSession({email, password})
     return session
   } catch (e) {
      throw new Error(e as string)
   }
}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if(!currentAccount) throw Error;

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )

        if(!currentUser) throw Error;

        return currentUser.documents[0];
    } catch (e) {
        console.log(e);
        throw new Error(e as string);
    }
}