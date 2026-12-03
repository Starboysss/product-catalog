## Lab 4 Guide Questions

1. **Why do we use two separate states, `searchText` and `debouncedSearch`, instead of only one?**
   We use two states to prevent the expensive filtering logic from running on every single keystroke. `searchText` updates immediately for the UI (so the user sees what they type), but `debouncedSearch` only updates after the user stops typing for 300ms, triggering the actual filter.

2. **What would happen if the debounce effect did not return a cleanup function?**
   Without the cleanup function (`clearTimeout`), the timer from the previous keystroke would still be running. If you type quickly, multiple timers would stack up and fire simultaneously, leading to performance issues and potential bugs where the state updates with an outdated search term.

3. **What is the purpose of the dependency array? What happens if it is empty (`[]`)? What happens if it is left out completely?**
   The dependency array tells React *when* to re-run the `useEffect`. If empty `[]`, it only runs once when the component mounts. If left out completely, it runs after *every single render*, which can cause infinite loops if the effect updates state.

4. **Why should we avoid sorting the original `products` array directly?**
   We treat state and imported data as immutable. Mutating the original array directly can cause unpredictable side effects, break other parts of the app that rely on the original order, and prevent React from properly detecting changes. We use `[...products]` to create a safe copy.

5. **Is the filtered product list better stored in its own state, or calculated from existing state during rendering? Explain your choice.**
   Calculated during rendering. Storing it in state creates "derived state" which can easily become out of sync with the base data or filter states. Calculating it on the fly ensures the UI is always perfectly in sync with the current filters.