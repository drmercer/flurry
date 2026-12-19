Current style thoughts

Use techstyle.css

The generated snippet with the hue I like.

```html
<!-- download and host the stylesheet yourself: -->
<link rel="stylesheet" href="/techstyle.css" />
<!-- set your theme: -->
<style>
  :root {
    --t-hue: 276;
    color-scheme: dark;
    --t-swapped: 1;
  }
</style>
<meta name="theme-color" content="#403ebb"></meta>
<!-- the non-theme color, if you need it: #ffffff -->
```

But I also think it would be cool to do a dynamic effect
- adjust the background hue over the course of the day to convey the passage of time
- snow falling effect (unless prefers reduced motion is on)
  - increase the speed of the snow / wind based on how many tasks are in progress?
