## Laboratory Exercise 4: Guide Questions

1. **Why use separate `searchText` and `debouncedSearch` states?**  
   `searchText` updates immediately as I type. `debouncedSearch` updates after a
   300 ms pause, so the results don't need to update on every keystroke.

2. **What would happen without the debounce cleanup function?**  
   Previous timers could keep running while I continue typing. They might apply
   outdated search text and cause unnecessary updates.

3. **What is the purpose of the dependency array?**  
   It tells React when an effect should run again. An empty array means the
   effect runs after the initial render only. If it is omitted, the effect runs
   after every render.

4. **Why avoid sorting the original products array directly?**  
   Sorting changes the array. I copy it first so the imported product data
   stays unchanged.

5. **Should the filtered list be stored in its own state?**  
   I calculate it from the existing product and filter state during rendering.
   This avoids keeping duplicate data that could get out of sync.
