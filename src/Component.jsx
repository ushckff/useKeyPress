import { useKeyPress } from "./useKeyPress";

export default function Component() {
  useKeyPress("a", (e) => {
    e.preventDefault();
    console.log('The "a" key was pressed');
  });

  return null;
}
