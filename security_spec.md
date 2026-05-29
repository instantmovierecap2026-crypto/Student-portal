# Security Specification - CHERCHER Student Portal

## Data Invariants
- A student record must exist for a result to be considered valid in the UI.
- Results are only accessible if `publishStatus` is `true`.
- Students can only fetch their own records if they know their specific `studentId`.
- No write operations are permitted from the student portal.

## The Dirty Dozen (Attack Vectors)
1.  **Unauthorized Write**: Attempting to create a student via client SDK. (Expected: DENIED)
2.  **Result Modification**: Attempting to update `finalAverage` or `status`. (Expected: DENIED)
3.  **Unpublished Leak**: Attempting to read a result where `publishStatus` is `false`. (Expected: DENIED)
4.  **Bulk Scraping**: Attempting to `list` all students without specific filters. (Expected: DENIED)
5.  **Subject Tampering**: Attempting to add or delete subjects. (Expected: DENIED)
6.  **ID Poisoning**: Injecting a 2KB string as a `studentId`. (Expected: DENIED via `isValidId`)
7.  **Grade Spoofing**: Attempting to change the `grade` of a result. (Expected: DENIED)
8.  **Status Flip**: Attempting to change `publishStatus` to `true` for private records. (Expected: DENIED)
9.  **Relational Orphan**: Attempting to read results for a non-existent student ID. (Expected: Allowed if publishStatus is true, but logically consistent)
10. **Admin Bypass**: Attempting to write into an `admins` collection (if it existed) or pretending to be an admin. (Expected: DENIED)
11. **Metadata Tampering**: Attempting to overwrite `updatedAt` timestamps. (Expected: DENIED)
12. **PII Leak**: Attempting to fetch a list of all names and ages of students in the school. (Expected: DENIED)

## Rules Implementation Strategy
- Default deny all.
- Allow `get` on `/students/{studentId}` for correctly formatted IDs.
- Allow `list` and `get` on `/results` ONLY if `publishStatus == true`. 
- No write permissions for any collection.
- Enforcement of App Check in actual deployment (configured via GCP/Firebase console).
