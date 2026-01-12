# React to Vue 3 Conversion Guide

This document provides a comprehensive guide for completing the conversion of this React application to Vue 3.

## Current Status

### ✅ Completed Components

#### Core Application Files
- `package.json` - Updated with Vue 3 dependencies
- `vite.config.ts` - Configured for Vue with `@vitejs/plugin-vue`
- `main.ts` - Vue app initialization
- `index.html` - Updated script reference

#### Converted Components
- `PageHeader.vue` - Simple presentational component
- `Stepper.vue` - Multi-step indicator with completed/active states
- `AppCard.vue` - Application card with connect button
- `ErrorPanel.vue` - Error display with troubleshooting steps
- `SuccessPanel.vue` - Success confirmation component
- `CredentialsForm.vue` - Credentials input form
- `Sidebar.vue` - Navigation sidebar with SVG icons
- `Header.vue` - Top navigation header with breadcrumbs
- `App.vue` - Main application component (partial conversion)

### 🚧 Components Still Requiring Conversion

#### High Priority (Core Functionality)
1. **CredentialsLanding.vue** - Landing page for credentials setup
   - Complex SVG background with circles
   - Multiple sub-components (BackgroundGroup, ContentGroup, ConnectedContent)
   - Modal integration

2. **AppSettingsLanding.vue** - App settings configuration page
   - Similar background pattern to CredentialsLanding
   - Modal integration

3. **AppSettingsSuccess.vue** - Success state for app settings
   - Alert banner component
   - Background patterns

4. **UserSettingsLanding.vue** - User settings configuration page
   - Dynamic content based on configuration state
   - Modal integration

5. **ConnectModalWrapper.vue** - Complex multi-screen modal
   - Form with validation
   - Multi-step workflow (form → connecting → details → save)
   - Connection testing logic
   - Large component (~750 lines)

6. **AppSettingsModal.vue** - App settings form modal
   - Select dropdowns
   - Form validation
   - Step indicator

7. **UserSettingsModal.vue** - User settings form modal
   - Toggle switches
   - Custom SVG toggle component
   - Settings configuration

#### Medium Priority (Imports/Utilities)
- `imports/TableSection.tsx` - Data table component
- Various SVG import files in `imports/` directory

## Key Conversion Patterns Used

### 1. Component Structure
```vue
<script setup lang="ts">
// Imports
import { ref } from 'vue'

// Props definition
interface Props {
  title: string
  count?: number
}

const props = defineProps<Props>()

// Emits definition
const emit = defineEmits<{
  click: [id: string]
  change: [value: string]
}>()

// State
const localState = ref('')
</script>

<template>
  <div>{{ title }}</div>
</template>
```

### 2. State Management
```typescript
// React
const [value, setValue] = useState('initial')

// Vue
const value = ref('initial')
value.value = 'new value' // access/update
```

### 3. Event Handling
```vue
<!-- React: onClick={() => handler()} -->
<!-- Vue: -->
<button @click="handler()">Click</button>

<!-- React: onChange={(e) => setValue(e.target.value)} -->
<!-- Vue: -->
<input v-model="value" />
<!-- or -->
<input @input="(e) => value = e.target.value" />
```

### 4. Conditional Rendering
```vue
<!-- React: {condition && <Component />} -->
<!-- Vue: -->
<Component v-if="condition" />

<!-- React: {condition ? <A /> : <B />} -->
<!-- Vue: -->
<A v-if="condition" />
<B v-else />
```

### 5. List Rendering
```vue
<!-- React: items.map(item => <Item key={item.id} {...item} />) -->
<!-- Vue: -->
<Item
  v-for="item in items"
  :key="item.id"
  v-bind="item"
/>
```

### 6. Modals with Teleport
```vue
<script setup lang="ts">
interface ModalProps {
  isOpen: boolean
}

defineProps<ModalProps>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 bg-black/50">
      <div class="modal-content">
        <button @click="emit('close')">Close</button>
      </div>
    </div>
  </Teleport>
</template>
```

## Conversion Checklist for Remaining Components

### For Each Component:

1. **File Setup**
   - [ ] Create `.vue` file
   - [ ] Add `<script setup lang="ts">` section
   - [ ] Import Vue functions (`ref`, `computed`, `watch`, etc.)
   - [ ] Import child components

2. **Props & Emits**
   - [ ] Define TypeScript interfaces
   - [ ] Use `defineProps<PropsType>()`
   - [ ] Use `defineEmits<EmitsType>()`

3. **State Conversion**
   - [ ] Convert `useState` → `ref()` or `reactive()`
   - [ ] Convert `useEffect` → `onMounted()`, `watch()`, or `watchEffect()`
   - [ ] Convert `useCallback` → `computed()` or regular functions
   - [ ] Convert `useMemo` → `computed()`

4. **Template Conversion**
   - [ ] Copy JSX to `<template>` section
   - [ ] Replace `className` with `class`
   - [ ] Replace `{value}` with `{{ value }}`
   - [ ] Convert event handlers (`onClick` → `@click`)
   - [ ] Convert conditionals (`&&` → `v-if`, ternary → `v-if`/`v-else`)
   - [ ] Convert lists (`.map()` → `v-for`)
   - [ ] Convert two-way binding (`value + onChange` → `v-model`)

5. **Testing**
   - [ ] Verify component renders
   - [ ] Test all user interactions
   - [ ] Check prop passing
   - [ ] Verify event emissions

## Special Cases

### Background SVG Components
Components like `BackgroundGroup` in various landing pages have complex SVG patterns. These can:
1. Remain as separate sub-components within the same `.vue` file
2. Be extracted to separate `.vue` files
3. Be left as render functions if extremely complex

Example structure:
```vue
<script setup lang="ts">
// Main component logic
</script>

<template>
  <div class="relative">
    <BackgroundGroup />
    <ContentGroup />
  </div>
</template>

<!-- Sub-component in same file -->
<script setup lang="ts">
// Or define inline in template
</script>
```

### Toggle Switch Component
The `UserSettingsModal` uses a custom toggle switch with SVG filters. This should:
1. Be extracted to a separate `ToggleSwitch.vue` component
2. Use `v-model` for two-way binding
3. Maintain the SVG filter definitions

### Form Validation
Components with form validation should:
1. Use `computed` for validation logic
2. Use `ref` for form state
3. Emit events on form submission
4. Consider using VeeValidate library for complex forms (optional)

## Next Steps

1. **Convert Modal Components** - Start with simpler modals (AppSettingsModal, UserSettingsModal)
2. **Convert Landing Pages** - Convert the landing page components
3. **Convert ConnectModal** - The most complex modal, save for last
4. **Test Integration** - Ensure all components work together
5. **Clean Up** - Remove old `.tsx` files, update imports

## Running the Application

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build
```

## Dependencies

### Vue 3 Ecosystem
- `vue@3.5.13` - Core framework
- `@vitejs/plugin-vue@5.2.1` - Vite plugin
- `vue-tsc@2.2.0` - TypeScript support

### UI Libraries
- `radix-vue@1.9.13` - Headless UI components (replacement for Radix React)
- `lucide-vue-next@0.469.0` - Icon library
- `@vueuse/core@11.4.0` - Vue composition utilities

### Styling (unchanged)
- `tailwindcss@4.1.12`
- `@tailwindcss/vite@4.1.12`
- Utility libraries: `clsx`, `tailwind-merge`, `class-variance-authority`

## Common Issues & Solutions

### Issue: "Cannot find module './Component.vue'"
**Solution**: Ensure component is converted and path is correct. Vue files use `.vue` extension.

### Issue: "ref is not defined"
**Solution**: Import ref from Vue: `import { ref } from 'vue'`

### Issue: "v-model doesn't work on custom component"
**Solution**: Use `defineModel()` macro or emit `update:modelValue` event

### Issue: "SVG paths not rendering"
**Solution**: Use `:d` binding for dynamic path data: `<path :d="svgPath" />`

### Issue: "Modal doesn't close on backdrop click"
**Solution**: Use `@click.self` to only trigger on the backdrop element itself

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Vue 3 Migration Guide](https://v3-migration.vuejs.org/)
- [Radix Vue Documentation](https://www.radix-vue.com/)
- [VueUse Documentation](https://vueuse.org/)

## Contact & Support

For questions or issues during conversion, refer to the component examples already converted in this project.
