import { style, } from "./lib/index.js"
import { Provider } from "./lib/provider.js"
import { Theme } from "./component/theme.js"
export function Stylesheet() {
      style(/*css*/`
            :root {
                  --primary: ${Provider.of(Theme).primary};
                  /*The default color value for the brand color*/
                  --primary-emphasis: ${Provider.of(Theme).primaryEmphasis};
                  /*The default color value for the brand color*/
                  --fg: ${Provider.of(Theme).fg};
                  /*Accessible text color (against body, plus subtle and muted color tokens)*/
                  --fg-emphasis: ${Provider.of(Theme).fgEmphasis};
                  /*Emphasized text color for use with muted background tokens*/
                  --bg: #fff;
                  /*For solid colored backgrounds with high contrast*/
                  --bg-emphasis: ${Provider.of(Theme).bgEmphasis};
                  --border-color: ${Provider.of(Theme).borderColor};
                  /*Borders and dividers*/
                  --border: ${Provider.of(Theme).border};
                  --fg-primary: ${Provider.of(Theme).fgPrimary};
                  /*Text color that needs to be readable on the base and bg colors*/
                  --fg-primary-emphasis: ${Provider.of(Theme).fgPrimaryEmphasis};
                  /*Text color that needs to be readable on the base and bg colors*/
                  --shadow: ${Provider.of(Theme).shadow};
                  --error: ${Provider.of(Theme).error};
                  --error-emphasis: ${Provider.of(Theme).errorEmphasis};
                  --fg-error: ${Provider.of(Theme).fgError};
            }

            
            body {
                  height: 100vh;
                  overflow: hidden;
                  margin: 0;
                  width: 100vw;
                  display: flex;
                  flex-direction: column;
                  background-color: var(--bg);
                  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
            }

            * {
                  color: var(--fg);
                  background-color: transparent;
            }

            button {
                  width: 20%;
                  min-width: 100px;
                  font-weight: bolder;
                  text-transform: capitalize;
                  background-color: var(--primary);
                  color: var(--fg-primary);
                  display: flex;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
            }

            button:hover {
                  background-color: var(--primary-emphasis);
                  color: var(--fg-primary-emphasis);
            }

            button:active {
                  background-color: var(--primary);
                  color: var(--fg-primary);
            }

            input,
            select,
            details {
                  width: 60%;
                  min-width: 150px;
                  max-width: 500px;
            }

            input:focus,
            select:focus {
                  outline: none;
            }

            .context-menu {
                  width: 250px;
                  height: 150px;
                  overflow-y: scroll;
                  overflow-x: hidden;
                  display: flex;
                  flex-direction: column;
                  gap: 5px;
            }

            select,
            .context-menu {
                  background-color: var(--primary);
            }

            select {

                  &,
                  &::picker(select) {
                        appearance: base-select;
                  }
            }

            select:open::picker(select),
            .context-menu {
                  border: var(--border);
                  border-radius: 4px;
                  padding: 5px;
                  box-sizing: border-box;
                  box-shadow: var(--shadow);
            }

            .context-menu-option:hover,
            option:hover {
                  background-color: var(--bg-emphasis);
            }

            select::picker-icon {
                  content: '⌵';
            }

            option:checked {
                  font-weight: bolder;
            }

            select:open::picker-icon {
                  rotate: 180deg;
            }

            .context-menu-option {
                  padding: 4px;
            }

            option,
            .context-menu-option {
                  border-radius: 4px;
                  background-color: var(--bg);
            }

            .icon-btn {
                  width: 32px;
                  min-width: 32px;
            }

            .scroll {
                  overflow-x: hidden;
                  overflow-y: scroll;
            }

            .x-scroll {
                  overflow-x: scroll;
                  overflow-y: hidden;
            }

            .xy-scroll {
                  overflow-x: scroll;
                  overflow-y: scroll;
            }

            .x-scroll,
            .scroll,
            .xy-scroll,
            .context-menu {
                  -ms-overflow-style: none;
                  scrollbar-width: none;
            }

            .pane {
                  min-width: 200px;
                  width: 33%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  flex-direction: column;
                  gap: 20px;
                  height: 100%;
                  overflow: scroll;
                  -ms-overflow-style: none;
                  scrollbar-width: none;
                  border-left: var(--border);
                  border-right: var(--border);
                  box-shadow: var(--shadow);
            }

            *::-webkit-scrollbar {
                  display: none;
            }

            input,
            button,
            select {
                  box-shadow: var(--shadow);
                  border: var(--border);
                  border-radius: 4px;
                  height: 32px;
                  box-sizing: border-box;
                  padding: 5px;
            }

            summary {
                  margin-bottom: 30px;
                  font-weight: bolder;
            }

            details summary {
                  list-style: none;

                  &::before {
                        content: "⌵";
                        display: inline-block;
                        transform: rotate(270deg);
                        margin-right: 5%;
                  }

                  [open] &::before {
                        transform: rotate(0deg);
                  }
            }

            hr {
                  width: 80%;
                  background-color: var(--fg);
                  height: .5px;
            }

            .icon-btn-bar {
                  height: 32px;
                  align-items: center;
                  display: flex;
                  flex-direction: row;
                  gap: 10px;
            }

            .icon-btn-bar>.icon-btn {
                  border: none;
                  box-shadow: none;
            }

            .box,
            .card {
                  border-radius: 4px;
                  border: var(--border);
                  box-shadow: var(--shadow);
            }

            .card {
                  padding: 10px;
                  min-width: 350px;
                  width: 33%;
                  height: 70%;
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                  align-items: center;
                  justify-content: center;
            }

            .toast {
                  position: fixed;
                  right: 10px;
                  top: 10px;
                  width: 300px;
                  height: 50px;
                  border-radius: 4px;
                  background-color: var(--error);
                  border: 2px solid var(--error-emphasis);
                  color: var(--fg-error);
                  box-shadow: 2px 3px 2px var(--bg-emphasis);
                  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
                  padding: 10px;
            }

            /**

            layout classes

            */
            .center {
                  align-items: center;
                  justify-content: center;
            }
            .gap-sm {
                  gap: 2px;
            }
            .gap {
                  gap: 10px;
            }
            .gap-big {
                  gap: 20px;
            }
            .left-panel, .right-panel {
                  width: 33%;
                  height: 100%;
                  background-color: var(--bg);
            }

            .left-panel {
                  border-right: var(--border);
            }
            .right-panel {
                  border-left: var(--border);
            }
            .body {
                  height: calc(100vh - 32px);
                  width: 100vw;
            }

            .row {
                  display: flex;
                  flex-direction: row;
            }
            .col {
                  display: flex;
                  flex-direction: column;
            }
            .content {
                  width: 100%;
                  height: 100%;
                  background-color: var(--bg);
            }
            .top-bar, .header {
                  width: 100vw;
                  box-sizing: border-box;
                  display: flex;
                  flex-direction: row;
                  gap: 10px;
                  border-bottom: var(--border);
                  box-shadow: var(--shadow);
            }

            .header {
                  height: 35px;
            }

            .top-bar {
                  height: 35px;
                  position: fixed;
                  top: 0px;
                  left: 0px;
            }
      `)
}