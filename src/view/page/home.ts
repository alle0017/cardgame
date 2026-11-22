import { getBoard } from "../../model/game.js";
import { FirebaseComponent } from "../../model/lib/firebase/firebase.js";
import { DeckService } from "../../service/deck.js";
import { DeckModel } from "../../service/store.js";
import { DeckSelector } from "../component/deck_selector/deck_selector.js";
import { Exception } from "../component/theme.js";
import { Component, bind } from "../lib/index.js";
import { Provider } from "../lib/provider.js";
import { Router } from "../lib/router.js";
import type { GamePageParams } from "./game.js";
import { fileAsDataUrl } from "../component/card_builder/clipboard.service.js";

const { div, input, button, } = Component;

export type ImportedImage = {
    img: string;
    name: string;
};
export function importImages(): Promise<ImportedImage[]> {
      return new Promise((resolve) => {
            const input = document.createElement("input");

            input.type = "file";
            input.accept = "image/*";
            input.setAttribute("webkitdirectory", "");
            input.setAttribute("directory", "");
            input.multiple = true;
            input.addEventListener('change', async () => {
                  const files = Array.from(input.files ?? []);
                  const images = files
                  .filter(file => file.type.startsWith("image/"))
                  .map(async file => ({
                        img: await fileAsDataUrl(file),
                        name: file.name.slice(0, file.name.indexOf('.'))
                  }))

                  resolve(await Promise.all(images));
            });

            input.addEventListener("cancel", () => resolve([]));

            input.click();
      });

}

async function importNewCards() {
      const service = Provider.of(DeckService);
      const cards = await importImages();
      for (const card of cards) {
            service.createCard({ id: 0, ...card }).catch(Exception);
      }
}
export function HomePage() {
      const board = getBoard();
      const nickname = bind();
      const opponent = bind();
      const game = bind();
      const decks: Map<string, DeckModel> = new Map;
      async function loadDecks() {
            if (decks.size != board.decks.length) {
                  throw new Error("can't continue as some decks are missing");
            }
            const promises = decks.entries().map(async ([k,v]) => [k, await Provider.of(DeckService).getDeck(v)] as const)
            const entries = await Promise.all(promises);
            return new Map(entries);
      }
      async function play() {
            try {
                  if (!nickname.value.replaceAll(' ', '') || !opponent.value.replaceAll(' ', '') || !game.value.replaceAll(' ', '')) {
                        return;
                  }

                  Provider.of(Router).goto('/game', {
                        local: nickname.value.replaceAll(' ', ''),
                        remote: opponent.value.replaceAll(' ', ''),
                        game: game.value.replaceAll(' ', ''),
                        decks: await loadDecks(),
                        board
                  } satisfies GamePageParams);
            } catch (e) {
                  Exception(e)
            }
            
      }
      async function playSolo() {
             try {
                  Provider.of(Router).goto('/game', {
                        local: 'local',
                        remote: 'remote',
                        game: 'local game only',
                        decks: await loadDecks(), 
                        solo: true,
                        board
                  } satisfies GamePageParams);
            } catch (e) {
                  Exception(e)
            }
      }
      return div({ class: 'body col gap center' },
            div({ class: 'card' },
                  ...(FirebaseComponent.hasKey() ? [
                        input({ ...nickname.binding, placeholder: 'insert here your nickname' }), 
                        input({ ...opponent.binding, placeholder: 'insert here the opponent nickname'  }), 
                        input({ ...game.binding, placeholder: 'insert here the game password' }), 
                  ]: [
                        button({ click: () => Provider.of(Router).goto('/settings') },
                              'Cloud settings are missing, set it here'
                        )
                  ]),
                  ...board.decks.map(k => 
                        DeckSelector({ placeholder: `select the ${k} deck`, deckSelected: model => decks.set(k, model) }),
                  ),
                  
                  FirebaseComponent.hasKey() ? 
                        button({ click: play }, 
                              'Play'
                        ): '',
                  button({ click: playSolo }, 
                        'Play solo'
                  ),
                  button({ click: () => Provider.of(Router).goto('/deck') }, 
                        'Build deck'
                  ),
                  button({ click: () => Provider.of(Router).goto('/card_builder') }, 
                        'Build card'
                  ),       
                  button({ click: () => Provider.of(Router).goto('/board_builder') }, 
                        'Build board'
                  ),  
                  button({ click: importNewCards }, 
                        'Import cards'
                  ),      
                  button({ click: () => Provider.of(Router).goto('/settings') }, 
                        'Settings'
                  ),
            )
      )
}