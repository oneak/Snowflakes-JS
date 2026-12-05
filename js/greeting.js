/*
 * Greeting: always shows next year in the heading.
 * Created for the Snowflakes tutorial.
 */

const nextYear = new Date().getFullYear() + 1;
document.getElementById('next-year').textContent = nextYear;
