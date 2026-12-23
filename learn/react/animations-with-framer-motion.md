# Animations with Framer Motion

A free React lesson from CoderGallery: https://codergallery.com/learn/react/animations-with-framer-motion

**Framer Motion** is the de-facto animation library. Declarative `motion.div` API, gestures, layout animations, presence transitions.

## Example

```jsx
import { motion, AnimatePresence } from "framer-motion";

<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      Toast!
    </motion.div>
  )}
</AnimatePresence>
```

Output:

```
Smooth enter/exit animation tied to React state
```
