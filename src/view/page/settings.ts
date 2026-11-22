import { CloudKeyInput } from "../component/cloud_key/cloud_key_input.js";
import { icon, Icons } from "../component/icons.js";
import { ThemePicker } from "../component/theme/theme_picker.js";
import { Component, } from "../lib/index.js";
import { importSettings, downloadSettings } from "./settings.service.js";
const { div, h4, button, details, summary } = Component;

export function SettingsPage() {
      return div({ style: `padding: 50px 20%;`, class: 'scroll body col' },
            h4({}, 'Share'),
            details({ style: `padding: 10px; width: 100%;` },
                  summary({ style: `margin-bottom: 30px;` },
                        'Share your game settings with other players'
                  ),
                  div({ class: 'row', style: 'gap: 10px;' },
                        button({ class: 'icon-btn', click: downloadSettings }, 
                              icon({},
                                    Icons.Share
                              )
                        ),
                        button({ class: 'icon-btn', click: importSettings }, 
                              icon({},
                                    Icons.Upload
                              )
                        ),
                  )
            ),
            h4({}, 'Theme'),
            ThemePicker(),
            h4({ }, 'Cloud settings'),
            CloudKeyInput(),
      )
}