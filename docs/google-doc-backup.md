# Google Doc Backup Plan

## Goal

Create a backup Google Doc containing the currently filtered attendance summary and attendance log.

## Implemented in this starter

- Build a document title from the current date range
- Build plain text content for the backup document
- Build a Docs API request payload that can be sent with `documents.batchUpdate`
- Show a preview in the mobile UI

## Remaining integration work

### 1. Authenticate with Google

- Add Google sign-in to the mobile app
- Request scopes needed for Docs creation and editing

### 2. Create the Google Doc

- Call Google Docs `documents.create`
- Capture the returned `documentId`

### 3. Insert the attendance backup content

- Call `documents.batchUpdate`
- Send the generated `insertText` request payload

### 4. Save backup metadata

- Store the generated document id
- Store timestamp, class filter, and date range
- Keep a basic history of backup jobs

## API notes

Based on the official Google Docs API documentation, the standard workflow is:

1. Create a blank document with `documents.create`
2. Update the document with `documents.batchUpdate`

Official references:

- [Google Docs document concepts](https://developers.google.com/workspace/docs/api/concepts/document)
- [Google Docs requests and responses](https://developers.google.com/workspace/docs/api/concepts/request-response)
- [Google Docs batchUpdate reference](https://developers.google.com/docs/api/reference/rest/v1/documents/batchUpdate)

## Suggested implementation choice

For this app, the cleanest path is:

- Mobile app handles filter selection and document content generation
- A small backend or serverless function handles Google OAuth tokens and Docs API calls

This is an inference from the current app architecture: because the app is mobile-first and does not
yet have authentication or secure secret storage, a backend-assisted integration will be simpler and
safer than embedding full Google Docs write logic directly into the client as the first version.
