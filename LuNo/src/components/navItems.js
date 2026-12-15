import catImage from '../img/cat-nobg.png';
import catClock from '../img/cat-clock.png';
import catBrag from '../img/cat-brag.png';
import catWorkout from '../img/workout.png';
import catRecipe from '../img/cat-recipe.png';

export const defaultNavIcon = catImage;

export const navItems = [
    { label: 'Timer', path: '/timer', icon: catClock },
    { label: 'Board', path: '/brag-board', icon: catBrag },
    { label: 'Calories Tracker', path: '/cal-tracker', icon: catWorkout },
    { label: 'Watch List', path: '/watch-list', icon: catImage },
    { label: 'Meal Idea', path: '/meal-idea', icon: catRecipe },
];
