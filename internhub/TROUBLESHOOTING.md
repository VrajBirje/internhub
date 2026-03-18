# Troubleshooting & FAQ

## Common Issues & Solutions

### Issue 1: Data Not Persisting
**Problem:** Form data disappears after refresh
**Solutions:**
- Check if localStorage is enabled in browser
- Verify `initializeStore()` is called in App.tsx
- Check browser console for localStorage errors
- Clear browser cache and localStorage, then try again

```typescript
// Manually clear localStorage if stuck
localStorage.clear()
localStorage.removeItem('studentRegistration')
```

---

### Issue 2: User Stuck on Auth Pages
**Problem:** User can't access registration after successful verification
**Solutions:**
- This is intentional! Registered users are redirected to home.
- To allow re-registration, dispatch `setLogout()`:

```typescript
import { setLogout } from '../store/studentSlice'
dispatch(setLogout()) // Clears registration state
```

---

### Issue 3: localStorage Not Available (Private Browsing)
**Problem:** Errors about localStorage
**Solution:** Already handled! The code wraps localStorage calls in try-catch blocks and works without localStorage.

---

### Issue 4: Stale Data After Logout
**Problem:** User logs out but old data still visible
**Solution:**
- Ensure `setLogout()` is called, not just `resetRegistrationState()`
- `setLogout()` clears localStorage and Redux state

```typescript
// Use this for complete cleanup
dispatch(setLogout())

// Not this (only clears localStorage, state may remain)
localStorage.clear()
```

---

### Issue 5: Multiple Users on Same Browser
**Problem:** One user's data interferes with another's
**Solution:**
- Current implementation stores only ONE user at a time
- Design choice for simplicity
- To support multiple users, modify storage key to include user ID:

```typescript
// Modify persistToLocalStorage function:
const userId = state.personalInfo.email // or unique ID
const storageKey = `studentRegistration_${userId}`
localStorage.setItem(storageKey, JSON.stringify(stateToSave))
```

---

## Redux State Structure Reference

```typescript
interface StudentRegistrationState {
  personalInfo: PersonalInfo
  education: EducationInfo[]
  skills: SkillItem[]
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  resumes: ResumeItem[]
  uploadedResumeUrl?: string | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  isRegistered: boolean
  registeredEmail: string | null
}
```

---

## Available Redux Actions

### Persistence Actions
```typescript
// Hydrate from localStorage (called automatically)
dispatch(hydrateRegistrationFromLocalStorage())

// Load registration status from localStorage
dispatch(setRegisteredFromStorage())

// Clear all data
dispatch(resetRegistrationState())  // Just clears localStorage
dispatch(setLogout())               // Clears localStorage AND Redux state
```

### State Updates
```typescript
// Update single personal info field
dispatch(updatePersonalField({ field: 'email', value: 'new@email.com' }))

// Update entire personal info
dispatch(setPersonalInfo(personalInfoObject))

// Update collections
dispatch(setEducation(educationArray))
dispatch(setSkills(skillsArray))
dispatch(setExperiences(experiencesArray))
dispatch(setProjects(projectsArray))
dispatch(setResume({ base64: resumeData, url: resumeUrl }))

// Mark as verified/registered
dispatch(setEmailVerified())
```

---

## Debugging Tips

### Check Current Redux State
```typescript
// In component
const state = useAppSelector(state => state.studentRegistration)
console.log('Current state:', state)
```

### Check localStorage
```javascript
// In browser console
console.log(JSON.parse(localStorage.getItem('studentRegistration')))
```

### Monitor Persistence
```typescript
// Add to persistToLocalStorage function for debugging
console.log('Persisting state:', stateToSave)
```

### Check Redux DevTools
- Install Redux DevTools Browser Extension
- View all dispatched actions and state changes
- Time-travel debugging available

---

## Performance Considerations

### localStorage Size
- Typical registration data: ~2-5 KB
- localStorage limit: 5-10 MB
- Current implementation: ✅ Well within limits

### Persistence Overhead
- Happens synchronously on every state change
- For large data sets, consider debouncing:

```typescript
// Example: Debounced persistence
let persistenceTimer: NodeJS.Timeout

const persistToLocalStorageDebounced = (state: StudentRegistrationState) => {
  clearTimeout(persistenceTimer)
  persistenceTimer = setTimeout(() => {
    persistToLocalStorage(state)
  }, 1000) // Wait 1 second after last change
}
```

---

## Browser Compatibility

| Browser | localStorage | Status |
|---------|-------------|--------|
| Chrome | ✅ | Fully supported |
| Firefox | ✅ | Fully supported |
| Safari | ✅ | Fully supported |
| Edge | ✅ | Fully supported |
| IE 11 | ✅ | Supported (with polyfills) |
| Private/Incognito | ⚠️ | Works but data cleared on close |

---

## Migration from Old Storage

If you had old localStorage keys, migrate them:

```typescript
// Add to store initialization
export const migrateOldStorage = () => {
  try {
    const oldRegistered = localStorage.getItem('studentRegistered')
    const oldEmail = localStorage.getItem('studentRegisteredEmail')
    
    if (oldRegistered || oldEmail) {
      const state = {
        isRegistered: oldRegistered === 'true',
        registeredEmail: oldEmail || null,
      }
      
      const current = JSON.parse(localStorage.getItem('studentRegistration') || '{}')
      const updated = { ...current, ...state }
      localStorage.setItem('studentRegistration', JSON.stringify(updated))
      
      // Clean up old keys
      localStorage.removeItem('studentRegistered')
      localStorage.removeItem('studentRegisteredEmail')
    }
  } catch (error) {
    console.error('Migration failed:', error)
  }
}

// Call in App.tsx before initializeStore()
useEffect(() => {
  migrateOldStorage()
  initializeStore()
}, [])
```

---

## Testing localStorage Locally

```bash
# Clear all data
localStorage.clear()

# Clear specific key
localStorage.removeItem('studentRegistration')

# View size (approximate)
const size = JSON.stringify(localStorage).length
console.log('Storage used:', (size / 1024).toFixed(2), 'KB')
```

---

## Advanced: Custom Persistence Hook

```typescript
import { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../store'

export const useAutoSave = () => {
  const state = useAppSelector(state => state.studentRegistration)
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Auto-save every 30 seconds
    const interval = setInterval(() => {
      console.log('Auto-saving...')
      persistToLocalStorage(state)
    }, 30000)

    return () => clearInterval(interval)
  }, [state])
}

// Usage in component:
// const MyComponent = () => {
//   useAutoSave()
//   return <div>Form will auto-save every 30s</div>
// }
```

---

## Common Error Messages

### "localStorage is not defined"
- **Cause:** Code running in environment without localStorage
- **Fix:** Already handled in code with try-catch blocks

### "Failed to persist registration state"
- **Cause:** localStorage quota exceeded or quota exceeded error
- **Fix:** Clear old data or increase quota

### "Unable to parse stored JSON"
- **Cause:** Corrupted localStorage data
- **Fix:** Clear and restart:
```javascript
localStorage.removeItem('studentRegistration')
location.reload()
```

---

## Support & Further Help

For detailed implementation info, see:
- [IMPLEMENTATION_COMPLETE.md](IMPLEMENTATION_COMPLETE.md)
- [PERSISTENCE_AND_AUTH_PROTECTION.md](PERSISTENCE_AND_AUTH_PROTECTION.md)
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

---

## Reporting Issues

Include in bug report:
1. Browser and version
2. Steps to reproduce
3. Redux state (from Redux DevTools)
4. localStorage contents (from console)
5. Error messages from console
