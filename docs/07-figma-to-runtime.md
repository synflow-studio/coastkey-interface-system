# 07 — Design Evidence to Runtime

Design evidence can define anatomy, semantic token intent, responsive states,
and composition. It does not replace runtime source truth.

For this example, design-system decisions land in explicit local owners:

```text
semantic color and spacing -> src/styles/tokens.css
component anatomy          -> src/components
collection composition     -> src/blocks
page grammar               -> src/layouts
data and session mapping   -> src/adapters and src/App.tsx
```

The color variables use universal semantic names such as surface, content,
border, action, and overlay. Product- or venue-specific raw color names are not
part of the component API. Shadows remain effect tokens rather than color
aliases.

Temporary transfer output, private design links, node identifiers, plugin state,
and raw design-workbench files are outside the public boundary. Any later visual
change should update the actual owner and then be verified against the running
surface.
