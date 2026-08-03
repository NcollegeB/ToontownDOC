# Common Files and Code Map

> **Verified example:** These paths were checked against the public Open Toontown `develop` branch at commit [`2f1f2c4`](https://github.com/open-toontown/open-toontown/tree/2f1f2c487446ae8b364590c6a11795ce20c72797) on August 3, 2026.

Use this page when your question begins with, “Where is the code for…?” It is organized by **feature cluster**, not just by directory, because a visible Toontown feature commonly spans client code, authoritative server code, a DC declaration, shared values, and resources.

Other Toontown projects and older Open Toontown revisions may move or rename files. When an exact path differs, search for the same class or feature name and rebuild the cluster from imports and callers.

## Four quick answers

---

| Question | Start here | Then open |
| --- | --- | --- |
| Where are the battle AI scripts? | `toontown/battle/DistributedBattleAI.py` and `toontown/battle/BattleCalculatorAI.py` | `BattleManagerAI.py`, the client `DistributedBattle.py`, `Movie*.py`, `SuitBattleGlobals.py`, and the battle declarations in `etc/toon.dc` |
| Where is walking controlled? | `otp/avatar/LocalAvatar.py` and `toontown/safezone/Walk.py` | `LocalToon.py`, `Toon.py`, `DistributedToon.py`, and Panda3D's installed `direct.controls` package |
| Where is rendering handled? | `toontown/toonbase/ToonBase.py` and `otp/otpbase/OTPRender.py` | `DisplayOptions.py`, camera code in `LocalAvatar.py`, world loaders, feature-specific camera files, and `resources/` |
| Where is shop code? | For the gag shop, begin with `DistributedNPCClerk.py`, `DistributedNPCClerkAI.py`, and `toontown/minigame/ClerkPurchase.py` | The gag-shop interior pair, `PurchaseBase.py`, inventory classes, its DC declarations, and—only for mail-order items—the separate `toontown/catalog/` cluster |

## Read the filename before reading the file

---

These conventions are clues, not guarantees:

| Pattern | Usually means |
| --- | --- |
| `Thing.py` | Client behavior, presentation, or the shared non-authoritative form |
| `ThingAI.py` | District-side authoritative behavior |
| `ThingUD.py` | UberDOG behavior whose responsibility is not limited to one district |
| `DistributedThing.py` | Client half of a distributed object |
| `DistributedThingAI.py` | AI half of that distributed object |
| `ThingBase.py` | Logic shared by multiple variants or layers |
| `ThingGlobals.py` | Constants, tables, identifiers, or tuning data |
| `ThingManager.py` | Coordinates several objects or a feature lifecycle |
| `ThingLoader.py` | Loads and unloads a place, world, or resource group |
| `Movie*.py` | Battle or activity presentation assembled from intervals |
| `*.dc` | The network contract connecting distributed implementations |

A filename tells you where to investigate. Imports, construction, callers, DC keywords, and lifecycle methods tell you what actually owns the behavior.

Do not search only inside `toontown/ai/` for server gameplay. That directory contains the AI process backbone and broad managers, while feature-specific `*AI.py` files usually live beside their client partners—for example, battle AI stays in `toontown/battle/` and fishing AI stays in `toontown/fishing/`.

## Battles

---

[Browse the battle cluster on GitHub](https://github.com/open-toontown/open-toontown/tree/2f1f2c487446ae8b364590c6a11795ce20c72797/toontown/battle)

There is no single `BattleAI.py` in this Open Toontown revision. The main server-side battle files live together in `toontown/battle/`.

| Responsibility | Representative paths |
| --- | --- |
| Create and track street battles | `toontown/battle/BattleManagerAI.py` |
| Authoritative battle lifecycle and state | `toontown/battle/DistributedBattleAI.py`, `DistributedBattleBaseAI.py` |
| Calculate hits, damage, lure, traps, bonuses, and rounds | `toontown/battle/BattleCalculatorAI.py` |
| Client battle lifecycle | `toontown/battle/DistributedBattle.py`, `DistributedBattleBase.py` |
| Animate accepted battle results | `toontown/battle/Movie.py`, `MovieCamera.py`, and the `Movie*.py` attack files |
| Award gag experience, inventory updates, quest credit, and Cog Gallery credit | `toontown/battle/BattleExperienceAI.py` |
| Props, particles, sounds, and reward presentation | `BattleProps.py`, `BattleParticles.py`, `BattleSounds.py`, `RewardPanel.py` |
| Shared battle constants and attack data | `toontown/battle/BattleBase.py`, `SuitBattleGlobals.py`, `toontown/toonbase/ToontownBattleGlobals.py` |
| Network fields | Battle class declarations in `etc/toon.dc` |

A useful first trace is:

```text
client chooses an action
        ↓
DC request or update
        ↓
DistributedBattleAI / DistributedBattleBaseAI
        ↓
BattleCalculatorAI calculates the authoritative round
        ↓
accepted round data is sent to clients
        ↓
DistributedBattle and Movie* files present the result
```

If you are changing **damage or whether an attack succeeds**, begin on the AI/calculator side. If you are changing **camera shots, animation timing, particles, or sounds**, begin on the client `Movie*.py` side.

## Walking, movement, and position

---

[Browse the avatar foundation on GitHub](https://github.com/open-toontown/open-toontown/tree/2f1f2c487446ae8b364590c6a11795ce20c72797/otp/avatar)

Walking crosses both the Panda3D runtime and Toontown gameplay states:

| Responsibility | Representative paths |
| --- | --- |
| Construct walkers, collisions, speeds, and the smart camera | `otp/avatar/LocalAvatar.py` |
| Enter and exit walking, swimming, and slow-walk states | `toontown/safezone/Walk.py`, `PublicWalk.py` |
| Toontown-specific local player behavior | `toontown/toon/LocalToon.py` |
| Walk and run animation states | `toontown/toon/Toon.py` |
| Network-visible Toon state and movement representation | `toontown/toon/DistributedToon.py` |
| General impulse-based motion helpers | `otp/movement/Mover.py`, `Impulse.py` |
| Toon speed and collision constants | `otp/otpbase/OTPGlobals.py`, `toontown/toonbase/ToontownGlobals.py` |

The actual walker implementations imported by `LocalAvatar.py`, such as `direct.controls.GravityWalker`, come from Panda3D's installed `direct` package. They are not stored in the Open Toontown repository.

Likewise, `DistributedToon.py` inherits Panda3D's installed `direct.distributed.DistributedSmoothNode`, which owns low-level position smoothing. Its distributed fields are declared under `DistributedSmoothNode` in `etc/otp.dc`.

Use the ownership question to choose your starting point:

- Input, collision response, or walk speed setup: `otp/avatar/LocalAvatar.py`
- Whether walking is enabled in a game state: `toontown/safezone/Walk.py`
- Toon animation while moving: `toontown/toon/Toon.py`
- How other players receive movement: `DistributedToon.py`, Panda3D's inherited `DistributedSmoothNode`, and its declaration in `etc/otp.dc`

## Rendering, cameras, and world loading

---

[Browse the client foundation on GitHub](https://github.com/open-toontown/open-toontown/tree/2f1f2c487446ae8b364590c6a11795ce20c72797/toontown/toonbase)

Panda3D owns the core renderer, so Open Toontown does not have one master `Rendering.py`. The repository configures the engine and builds scenes around it.

| Responsibility | Representative paths |
| --- | --- |
| Main Toontown application and ShowBase-level setup | `toontown/toonbase/ToonBase.py` |
| Camera bitmasks and reusable render effects | `otp/otpbase/OTPRender.py` |
| Window size, fullscreen, display pipes, and properties | `toontown/toonbase/DisplayOptions.py` |
| Toontown asset-loader wrapper | `toontown/toonbase/ToontownLoader.py` |
| Player camera and smart-camera behavior | `otp/avatar/LocalAvatar.py` |
| Battle camera composition | `toontown/battle/MovieCamera.py` |
| Hood lifecycle, sky, and area transitions | `toontown/hood/Hood.py` |
| Street and town scene loading | `toontown/town/TownLoader.py`, `Street.py` |
| Playground scene loading | `toontown/safezone/SafeZoneLoader.py`, `Playground.py` |
| Models, textures, shaders, DNA, fonts, and audio | `resources/phase_*/` |

For a missing model, begin with the call to `loader.loadModel(...)`, identify the requested resource path, check `model-path` in `etc/Configrc.prc`, and then inspect the matching phase under `resources/`.

## Shops, purchases, and economy

---

A “shop” can mean several different systems. Trace the specific transaction instead of editing every file with “shop” in its name.

### Gag shop

| Responsibility | Representative paths |
| --- | --- |
| Gag-shop room and client setup | `toontown/building/DistributedGagshopInterior.py` |
| Authoritative interior object | `toontown/building/DistributedGagshopInteriorAI.py` |
| Clerk interaction, movie state, and client request wiring | `toontown/toon/DistributedNPCClerk.py` |
| Gag-purchase interface and shared purchase UI behavior | `toontown/minigame/ClerkPurchase.py`, `PurchaseBase.py` |
| Validate and complete the purchase | `toontown/toon/DistributedNPCClerkAI.py` |
| Inventory representation | `toontown/toon/InventoryBase.py`, `InventoryNew.py` |
| Related network contract | Clerk, Toon inventory, and money fields in `etc/toon.dc` |

### Other economy clusters

| Feature | Start here |
| --- | --- |
| Mail-order catalog and item definitions | `toontown/catalog/CatalogManager.py`, `CatalogManagerAI.py`, `CatalogScreen.py`, and the `Catalog*Item.py` files |
| Bank and jellybean storage | `toontown/estate/DistributedBank.py`, `DistributedBankAI.py`, and `BankGlobals.py` |
| Kart shop | `toontown/building/DistributedKartShopInterior.py`, its `AI.py` pair, and `toontown/racing/KartShopGui.py` |
| Pet shop | `toontown/building/DistributedPetshopInterior.py`, its `AI.py` pair, and `toontown/pets/PetshopGUI.py` |
| Post-minigame gag purchase | `toontown/shtiker/PurchaseManager.py`, `PurchaseManagerAI.py`, `toontown/minigame/Purchase.py`, and `PurchaseBase.py` |

Money and inventory are authoritative. A client may request a purchase and display its result, but the server must validate the price, balance, inventory state, and requester.

## More common feature clusters

---

| Feature cluster | Main directories and useful starting files |
| --- | --- |
| Client startup and repository | `toontown/toonbase/ToontownStart.py`, `toontown/distributed/ToontownClientRepository.py`, `toontown/distributed/PlayGame.py`, plus the platform scripts in `darwin/`, `linux/`, or `win32/` |
| AI district startup | `toontown/ai/AIStart.py`, `toontown/ai/ToontownAIRepository.py` |
| UberDOG startup and services | `toontown/uberdog/UDStart.py`, `ToontownUDRepository.py`, then the relevant `*UD.py` service |
| Astron and network declarations | `astron/config/astrond.yml`, `etc/otp.dc`, `etc/toon.dc` |
| PRC configuration | `etc/Configrc.prc`; search the Python source for the same hyphenated configuration name |
| Toon appearance and player state | `toontown/toon/Toon.py`, `LocalToon.py`, `DistributedToon.py`, `DistributedToonAI.py`, `DistributedToonUD.py`, `ToonDNA.py` |
| Create-a-Toon | `toontown/makeatoon/MakeAToon.py`, `MakeAToonGlobals.py`, `BodyShop.py`, `ColorShop.py`, `NameShop.py` |
| Cogs and suit behavior | `toontown/suit/Suit.py`, `SuitDNA.py`, `DistributedSuit.py`, `DistributedSuitAI.py`, `DistributedSuitPlannerAI.py` |
| Quests and NPCs | `toontown/quest/Quests.py`, `QuestManagerAI.py`, `toontown/toon/NPCToons.py`, and the paired `DistributedNPC*.py` / `AI.py` files |
| Hoods, streets, and playgrounds | `toontown/hood/Hood.py`, `HoodDataAI.py`, `toontown/town/TownLoader.py`, `Street.py`, `toontown/safezone/SafeZoneLoader.py`, `Playground.py` |
| Buildings and interiors | `toontown/building/DistributedBuildingMgrAI.py`, the relevant `Distributed*Interior.py` / `AI.py` pair, and `ToonInterior.py` or `SuitInterior.py` |
| Minigames and the trolley | `toontown/minigame/DistributedMinigame.py`, `DistributedMinigameAI.py`, `MinigameCreatorAI.py`, `MinigameGlobals.py`, the matching game pair, and `toontown/safezone/DistributedTrolley.py` / `DistributedTrolleyAI.py` |
| Shtiker Book and major pages | `toontown/shtiker/ShtikerBook.py`, `ShtikerPage.py`, and feature pages such as `QuestPage.py`, `MapPage.py`, or `OptionsPage.py` |
| General Toontown GUI helpers | `toontown/toontowngui/`; Panda3D's reusable DirectGUI classes come from the installed `direct.gui` package |
| Chat, friends, and SpeedChat | `toontown/chat/`, `otp/chat/`, `toontown/friends/`, `otp/friends/`, `toontown/speedchat/`, `otp/speedchat/` |
| Estates and housing | `toontown/estate/DistributedEstate.py`, `DistributedEstateAI.py`, `EstateLoader.py`, plus paired house, furniture, garden, mailbox, and bank objects |
| Fishing, racing, golf, pets, and parties | Start with `DistributedFishingPond.py`, `DistributedRace.py`, `DistributedGolfCourse.py`, `DistributedPet.py`, or `DistributedParty.py`, then open its neighboring `AI.py` pair and globals |
| Text and localization | `toontown/toonbase/TTLocalizer.py`, `TTLocalizerEnglish.py`, plus `otp/otpbase/OTPLocalizer.py` for shared OTP text |
| Models, audio, DNA, and other assets | `resources/phase_3/` through `resources/phase_13/`; the resources directory is maintained as the separate `open-toontown/resources` repository |

Example resource paths include `resources/phase_3.5/models/gui/battle_gui.bam`, `resources/phase_3.5/audio/sfx/AV_footstep_walkloop.ogg`, and `resources/phase_4/dna/toontown_central_sz.dna`.

## Open these files together

---

When investigating a distributed feature, assemble its cluster in this order:

1. The visible client class, usually `Thing.py` or `DistributedThing.py`.
2. Its authoritative `ThingAI.py` class.
3. Its `ThingUD.py` class, if the feature crosses district boundaries.
4. The class and field declarations in `etc/otp.dc` or `etc/toon.dc`.
5. Any `Base.py`, `Globals.py`, manager, loader, or resource files used by the pair.
6. The code that creates the object and the code that cleans it up.

Do not assume matching filenames mean identical responsibilities. Read the DC field direction and trace the call.

## Search recipes

---

Run these commands from an Open Toontown repository root:

```bash
# List filenames related to a feature.
rg --files toontown otp | rg -i 'battle|shop'

# Find likely classes and methods inside one cluster.
rg -n '^class |^    def ' toontown/battle

# Find who imports, constructs, or calls a class.
rg -n 'BattleCalculatorAI|DistributedBattle' toontown otp

# Find the matching distributed declarations.
rg -n 'DistributedBattle|setInventory' etc/*.dc
```

In VS Code, the same method works with global Search: begin with a distinctive class name, then search for its imports, construction, method calls, and DC declaration.

## Before changing a common file

---

- [ ] I know whether the behavior is presentation, client intent, authoritative logic, shared data, or a resource.
- [ ] I found the class or manager that creates the object.
- [ ] I checked the client, AI, and UberDOG counterparts that exist.
- [ ] I checked the relevant DC declaration before changing a distributed method.
- [ ] I identified setup and cleanup lifecycle methods.
- [ ] I know whether the change requires a client, AI, UberDOG, Astron, or full-cluster restart.
- [ ] I can describe one successful case and one failure or cleanup case to test.

This is a task-centered companion to the [Open Toontown Source Tree Map](../reference/source-tree.md), which is organized by repository layer.

[← Toontown Development](index.md) · [Continue to Section 1: Adding Your First Feature →](adding-your-first-feature/index.md)
