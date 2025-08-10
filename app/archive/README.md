# Archive - Testing & Development Files

This folder contains archived versions of components and pages that were used for testing and development purposes.

## Files:

### `studio-test-page.tsx`
- **Purpose**: Simple test page for testing Replicate portrait generation
- **Features**: Basic selfie capture + style input + generate button
- **Use Case**: Quick testing of the Replicate API without the full app flow
- **Last Used**: When testing Replicate integration before implementing full app

## How to Use for Testing:

1. **Copy the test file back to its original location** when you need to test specific functionality
2. **Rename the current production file** to avoid conflicts
3. **Test the specific feature** you need to debug
4. **Restore the production file** when testing is complete

## Example Usage:

```bash
# To test Replicate API:
cp app/archive/studio-test-page.tsx app/studio/page.tsx

# To restore production:
cp app/archive/studio-production.tsx app/studio/page.tsx
```

## Note:
Always backup your current production files before testing with archived versions. 