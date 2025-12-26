import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="flex">
      <aside className="w-62 h-[aside] border-r border-separator flex flex-col justify-between">
        <div className="*:border-b *:border-separator *:px-4 *:py-2">
          <div className="h-fit space-y-1">
            <h2 className="headline">Components</h2>
            <p className="caption text-label-2">
              here is the list of all the avilable components{" "}
              <p className="u hover:text-label cursor-pointer pb-2">show all</p>
            </p>
          </div>
          <div
            id="search"
            className="w-full h-10 bg-background-2 text-label-3 callout"
          >
            Search
          </div>
          <div className="*:h-10 *:border-b *:border-separator *:px-4 *:py-2 !px-0 !py-0">
            <div className="callout">Buttons</div>
            <div className="bg-grouped text-label-2 !h-fit !border-b-0 *:px-4 *:py-1 flex flex-col justify-center *:h-8 *:border-b *:border-separator *:hover:bg-grouped-2  !px-0 !py-0">
              <div className="footnote">Regular Button</div>
              <div className="footnote">Secondary Button</div>
              <div className="footnote">Outline Button</div>
              <div className="footnote">Ghost Button</div>
              <div className="footnote">Link Button</div>
            </div>
            <div className="callout">Button</div>
            <div className="callout">Button</div>
            <div className="callout">Button</div>
            <div className="callout">Button</div>
            <div className="callout">Button</div>
          </div>
        </div>
      </aside>
      <div className="px-4 py-2 title">Buttons</div>
    </div>
  );
}
