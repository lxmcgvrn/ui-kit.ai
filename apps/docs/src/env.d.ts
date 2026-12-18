declare namespace NodeJS {
    interface ProcessEnv {
        /** The components' `repository.url`, from `next.config.mjs`. */
        readonly REPOSITORY_URL: string
    }
}
