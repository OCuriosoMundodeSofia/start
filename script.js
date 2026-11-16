/*
 * O CURIOSO MUNDO DE SOFIA
 * Script principal do jogo (Phaser).
 */
(() => {
  "use strict";

  // ============================================================
  // 1. CONFIGURAÇÃO GLOBAL
  // ============================================================

  const TILE_SIZE = 32;
  const VIEW_COLS = 17;
  const VIEW_ROWS = 12;
  const VIEW_WIDTH = VIEW_COLS * TILE_SIZE;
  const VIEW_HEIGHT = VIEW_ROWS * TILE_SIZE;
  const RENDER_SCALE = 2;
  window.ZOO_RENDER_SCALE = RENDER_SCALE;
  const PLAYER_SIZE = 24;
  const PLAYER_SPEED = 60;

  const COLORS = {
    blue: 0x2D3A9F,
    purple: 0x8E44AD,
    orange: 0xFF8C00,
    pink: 0xFFB7B2,
    white: 0xFFFFFF,
    ink: "#FFFFFF"
  };

  const TILE_ASSETS = {
    tile_floor_house: "assets/sprites/tiles/floor-house.png",
    tile_rug_top: "assets/sprites/tiles/rug_top.png",
    tile_rug_bottom: "assets/sprites/tiles/rug_bottom.png",
    tile_rug_left: "assets/sprites/tiles/rug_left.png",
    tile_rug_right: "assets/sprites/tiles/rug_right.png",
    tile_rug_top_left: "assets/sprites/tiles/rug_top_left.png",
    tile_rug_top_right: "assets/sprites/tiles/rug_top_right.png",
    tile_rug_bottom_left: "assets/sprites/tiles/rug_bottom_left.png",
    tile_rug_bottom_right: "assets/sprites/tiles/rug_bottom_right.png",
    tile_rug_center: "assets/sprites/tiles/rug_center.png",
    tile_hall_a: "assets/sprites/tiles/hallway_a.png",
    tile_hall_b: "assets/sprites/tiles/hallway_b.png",
    tile_grass_a: "assets/sprites/tiles/grass_a.png",
    tile_grass_b: "assets/sprites/tiles/grass_b.png",
    tile_concrete_a: "assets/sprites/tiles/concrete_a.png",
    tile_concrete_b: "assets/sprites/tiles/concrete_b.png",
    tile_wall_front: "assets/sprites/tiles/wall_house_front.png",
    tile_wall_other: "assets/sprites/tiles/wall_house_other.png",
    tile_fence_h: "assets/sprites/tiles/fence_h.png",
    tile_fence_v_left: "assets/sprites/tiles/fence_v_left.png",
    tile_fence_v_right: "assets/sprites/tiles/fence_v_right.png",
    tile_fence_top_left: "assets/sprites/tiles/fence_top_left.png",
    tile_fence_top_right: "assets/sprites/tiles/fence_top_right.png",
    tile_fence_bottom_left: "assets/sprites/tiles/fence_bottom_left.png",
    tile_fence_bottom_right: "assets/sprites/tiles/fence_bottom_right.png",
    tile_rug: "assets/sprites/tiles/rug_tile.png",
    tile_dirt: "assets/sprites/tiles/dirt.png",
    tile_water: "assets/sprites/tiles/water.png",
    tile_wall_pink: "assets/sprites/tiles/wall_pink.png",
    tile_wall_blue: "assets/sprites/tiles/wall_blue.png",
    tile_green: "assets/sprites/tiles/tile_green.png",
    tile_orange: "assets/sprites/tiles/tile_orange.png",
    tile_hedge: "assets/sprites/tiles/hedge.png",
    tile_stone: "assets/sprites/tiles/stone.png"
  };

  const OBJECT_ASSETS = {
    obj_bed: "assets/sprites/objects/bed.png",
    obj_desk: "assets/sprites/objects/desk.png",
    obj_wardrobe: "assets/sprites/objects/wardrobe.png",
    obj_space_poster: "assets/sprites/objects/space_poster.png",
    obj_space_poster_2: "assets/sprites/objects/space_poster_2.png",
    obj_cat_decoration: "assets/sprites/objects/cat_decoration.png",
    obj_books: "assets/sprites/objects/books.png",
    obj_door_closed_front: "assets/sprites/objects/door_closed_front.png",
    obj_door_closed_back: "assets/sprites/objects/door_closed_back.png",
    obj_door_closed_left: "assets/sprites/objects/door_closed_left.png",
    obj_door_closed_right: "assets/sprites/objects/door_closed_right.png",
    obj_door_open_left: "assets/sprites/objects/door_open_left.png",
    obj_door_open_front: "assets/sprites/objects/door_open_front.png",
    obj_door_open_back: "assets/sprites/objects/door_open_back.png",
    obj_sofa: "assets/sprites/objects/sofa.png",
    obj_portrait: "assets/sprites/objects/portrait.png",
    obj_tv: "assets/sprites/objects/tv.png",
    obj_bench: "assets/sprites/objects/bench.png",
    obj_armchair: "assets/sprites/objects/armchair.png",
    obj_living_room_table: "assets/sprites/objects/living_room_table.png",
    obj_chair_back: "assets/sprites/objects/chair_back.png",
    obj_chair_front: "assets/sprites/objects/chair_front.png",
    obj_chair_left: "assets/sprites/objects/chair_left.png",
    obj_chair_right: "assets/sprites/objects/chair_right.png",
    obj_table: "assets/sprites/objects/table.png",
    obj_fridge: "assets/sprites/objects/fridge.png",
    obj_sandwich_station: "assets/sprites/objects/sandwich_station.png",
    obj_window: "assets/sprites/objects/window.png",
    obj_hutch: "assets/sprites/objects/hutch.png",
    obj_stove: "assets/sprites/objects/stove.png",
    obj_tree: "assets/sprites/objects/tree.png",
    obj_bush: "assets/sprites/objects/bush.png",
    obj_plant: "assets/sprites/objects/plant.png",
    obj_zoo_gate: "assets/sprites/objects/zoo_gate.png",
    obj_picnic_blanket: "assets/sprites/objects/picnic_blanket.png",
    obj_picnic_basket: "assets/sprites/objects/picnic_basket.png",
    obj_sign_animals: "assets/sprites/objects/sign_animals.png",
    obj_fountain: "assets/sprites/objects/fountain.png",
    obj_flower: "assets/sprites/objects/flower.png",
    obj_sofia: "assets/sprites/objects/sofia_bottom.png",
    obj_cabinet: "assets/sprites/objects/cabinet.png"
  };

  // ============================================================
  // SPRITES DA SOFIA
  // ============================================================
  const CHARACTER_SPRITES = {
    basePath: "assets/sprites/characters/sofia",
    directions: ["down", "up", "right", "down-right", "up-right"],
    outfits: {
      pijama: "sofia-pijama",
      common: "sofia"
    },
    folders: {
      idle: "default",
      walk: "walk",
      interaction: "interaction"
    },
    frameCount: 4
  };

  const PLAYER_ANIMATION = {
    movementFrameRate: 8,
    interactionFrameRate: 8,
    idleFrameRate: 2,
    idleDelay: 2.5
  };

  function getCharacterSpriteFile(outfit, direction, state, frame) {
    const isPijama = outfit === "pijama";
    const folder = CHARACTER_SPRITES.folders[state];
    let prefix = isPijama ? "sofia-pijama" : "sofia";

    if (state === "idle" || state === "walk") {
      const suffix = direction === "down" ? "" : `-${direction}`;
      return `${CHARACTER_SPRITES.basePath}/${folder}/${prefix}${suffix}${frame}.png`;
    }

    const actionPrefix = isPijama ? "sofia-pijama-interaction" : "sofia-interaction";
    const suffix = direction === "down" ? "" : `-${direction}`;
    return `${CHARACTER_SPRITES.basePath}/${folder}/${actionPrefix}${suffix}${frame}.png`;
  }

  // ============================================================
  // 2. FUNÇÕES PARA CRIAR A GRADE DOS CENÁRIOS
  // ============================================================
  function createRoomLayout({ width = VIEW_COLS, height = VIEW_ROWS, doors = [] } = {}) {
    const grid = Array.from({ length: height }, (_, row) =>
      Array.from({ length: width }, (_, col) =>
        row === 0 || row === height - 1 || col === 0 || col === width - 1 ? "#" : "."
      )
    );

    for (const door of doors) {
      if (grid[door.row] && grid[door.row][door.col] !== undefined) {
        grid[door.row][door.col] = "D";
      }
    }

    return grid.map((row) => row.join(""));
  }

  function createZooLayout() {
    const width = 30;
    const height = 20;
    const grid = Array.from({ length: height }, () => Array(width).fill("."));

    for (let col = 0; col < width; col += 1) {
      grid[0][col] = "#";
      grid[height - 1][col] = "#";
    }
    for (let row = 0; row < height; row += 1) {
      grid[row][0] = "#";
      grid[row][width - 1] = "#";
    }
    grid[height - 1][14] = "D";
    grid[height - 1][15] = "D";
    grid[height - 1][16] = "D";

    for (let col = 3; col <= 26; col += 1) {
      grid[4][col] = "p";
      grid[15][col] = "p";
    }
    for (let row = 4; row <= 15; row += 1) {
      grid[row][3] = "p";
      grid[row][26] = "p";
    }
    for (let row = 15; row <= 18; row += 1) grid[row][15] = "p";

    return grid.map((row) => row.join(""));
  }

  function object(sprite, col, row, w, h, options = {}) {
    return {
      sprite,
      col,
      row,
      w: 1,
      h: 1,
      solid: false,
      collision: null,
      action: null,
      label: "",
      depthOffset: 0,
      interactionRadius: null,
      ...options
    };
  }

  // ============================================================
  // 3. MAPAS E POSICIONAMENTO DOS SPRITES
  // ============================================================
  const MAPS = {
    bedroom: {
      title: "Quarto da Sofia",
      width: 9,
      height: 9,
      layout: [
        "#########",
        "#########",
        "#.......#",
        "#.......#",
        "#.RRRRR.#",
        "#.RRRRR.#",
        "#.......#",
        "####D####",
        "####.####"
      ],
      floorFrames: ["tile_floor_house"],
      wallFrontFrame: "tile_wall_front",
      wallOtherFrame: "tile_wall_other",
      rugFrames: {
        top: "tile_rug_top",
        bottom: "tile_rug_bottom",
        left: "tile_rug_left",
        right: "tile_rug_right",
        topLeft: "tile_rug_top_left",
        topRight: "tile_rug_top_right",
        bottomLeft: "tile_rug_bottom_left",
        bottomRight: "tile_rug_bottom_right",
        center: "tile_rug_center"
      },
      tileOverrides: {
        "8,0": "tile_wall_front",
        "8,1": "tile_wall_front",
        "8,2": "tile_wall_front",
        "8,3": "tile_wall_front",
        "8,5": "tile_wall_front",
        "8,6": "tile_wall_front",
        "8,7": "tile_wall_front",
        "8,8": "tile_wall_front"
      },
      spawn: { col: 4, row: 4 },
      portals: [
        { col: 4, row: 8, to: "hallway", spawn: { col: 2, row: 2 }, label: "Ir para o corredor" }
      ],
      objects: [
        object("obj_space_poster", 1.5, 0.7, 2, 1, { depthOffset: 20 }),
        object("obj_space_poster_2", 5.5, 0.73, 2, 1, { depthOffset: 20 }),
        object("obj_desk", 3.5, 1.4, 2, 1, {
          solid: true,
          collision: [0.08, 0.2, 0.84, 0.72],
          action: "phone",
          label: "Atender a ligação da amiga",
          interactionRadius: 82,
          visualWidth: 50
        }),
        object("obj_door_open_front", 4, 7, 1, 1, { depthOffset: 3 }),
        object("obj_cat_decoration", 0.8, 5.5, 1, 1, { depthOffset: 20, visualWidth: 20 }),
        object("obj_books", 7.2, 5, 1, 1, { depthOffset: 20, visualWidth: 20, solid: true, collision: [0.15, 0.12, 0.75, 0.85] }),
        object("obj_bed", 1.5, 2.2, 2, 2, { solid: true, collision: [0.14, 0.02, 1.1, 0.7], visualWidth: 50 }),
        object("obj_wardrobe", 7, 1.6, 2, 2, {
          solid: true,
          collision: [0.05, 0.14, 0.9, 0.82],
          action: "look",
          label: "Escolher o look",
          interactionRadius: 50,
        }),
      ]
    },

    hallway: {
      title: "Corredor",
      width: 5,
      height: 10,
      layout: [
        "##D##",
        "##.##",
        "#...#",
        ".....",
        "#...#",
        "#...#",
        ".....",
        "#...#",
        "##.##",
        "##D##"
      ],
      floorFrames: ["tile_floor_house"],
      wallFrontFrame: "tile_wall_front",
      wallOtherFrame: "tile_wall_other",
      tileOverrides: {
        "9,0": "tile_wall_front",
        "9,1": "tile_wall_front",
        "9,3": "tile_wall_front",
        "9,4": "tile_wall_front",
      },
      spawn: { col: 2, row: 2 },
      portals: [
        { col: 2, row: 0, to: "bedroom", spawn: { col: 4, row: 6 }, label: "Entrar no quarto" },
        { col: 2, row: 9, to: "livingroom", spawn: { col: 7, row: 2 }, label: "Ir para a sala de estar" }
      ],
      objects: [
        object("obj_door_open_front", 2, 0, 1, 1, { depthOffset: 3 }),
        object("obj_door_closed_left", 0, 3, 1, 1, { solid: true, collision: [0, 0.3, 0.06, 0.5] }),
        object("obj_door_closed_right", 4, 3, 1, 1, { solid: true, collision: [0.96, 0.3, 0.06, 0.5] }),
        object("obj_door_closed_left", 0, 6, 1, 1, { solid: true, collision: [0, 0.3, 0.06, 0.5] }),
        object("obj_door_closed_right", 4, 6, 1, 1, { solid: true, collision: [0.96, 0.3, 0.06, 0.5] }),
      ]
    },

    livingroom: {
      title: "Sala de estar",
      width: 11,
      height: 9,
      layout: [
        "#######D###",
        "#######.###",
        "#.........#",
        "#.RRR.....#",
        "#.RRR.....D",
        "#.........#",
        "#.........#",
        "#######.###",
        "#######D###"
      ],
      floorFrames: ["tile_floor_house"],
      wallFrontFrame: "tile_wall_front",
      wallOtherFrame: "tile_wall_other",
      rugFrames: {
        top: "tile_rug_top",
        bottom: "tile_rug_bottom",
        left: "tile_rug_left",
        right: "tile_rug_right",
        topLeft: "tile_rug_top_left",
        topRight: "tile_rug_top_right",
        bottomLeft: "tile_rug_bottom_left",
        bottomRight: "tile_rug_bottom_right",
        center: "tile_rug_center"
      },
      tileOverrides: {
        "3,10": "tile_wall_front",
        "8,0": "tile_wall_front",
        "8,1": "tile_wall_front",
        "8,2": "tile_wall_front",
        "8,3": "tile_wall_front",
        "8,4": "tile_wall_front",
        "8,5": "tile_wall_front",
        "8,6": "tile_wall_front",
        "8,8": "tile_wall_front",
        "8,9": "tile_wall_front",
        "8,10": "tile_wall_front"
      },
      spawn: { col: 5, row: 2 },
      portals: [
        { col: 7, row: 0, to: "hallway", spawn: { col: 2, row: 8 }, label: "Ir para o corredor" },
        { col: 10, row: 4, to: "kitchen", spawn: { col: 1, row: 4 }, label: "Ir para a cozinha" },
        { col: 7, row: 8, to: "zoo", spawn: { col: 15, row: 17 }, label: "Sair de casa para o zoológico", locked: true }
      ],
      objects: [
        object("obj_sofa", 3, 1.9, 3, 2, { solid: true, collision: [-0.6, 0.3, 2.2, 0.5], visualWidth: 80 }),
        object("obj_bench", 3, 3.5, 2, 2, {
          solid: true,
          collision: [-0.25, 0.35, 1.5, 0.55],
          action: "puzzle",
          label: "Ler o livro e montar o quebra-cabeça",
          interactionRadius: 50,
          visualWidth: 60
        }),
        object("obj_armchair", 1, 3.4, 1, 1, { solid: true, collision: [-0.3, 0.1, 1.1, 0.7] }),
        object("obj_portrait", 5.4, 0.8, 2, 1, { depthOffset: 20, visualWidth: 20 }),
        object("obj_tv", 3, 6, 2, 1, { solid: true, collision: [-0.3, 0.1, 1.55, 0.7], visualWidth: 60 }),
        object("obj_living_room_table", 9, 1.7, 1, 1, { depthOffset: 3, solid: true, collision: [0.17, 0.1, 0.55, 0.7] }),
        object("obj_door_closed_front", 7, 8, 1, 1, { solid: true, collision: [-0.3, 0.9, 1.1, 0.7] })
      ]
    },

    kitchen: {
      title: "Cozinha",
      width: 10,
      height: 9,
      layout: [
        "##########",
        "##########",
        "#........#",
        "#........#",
        "D........#",
        "#........#",
        "#........#",
        "##########",
        "##########"
      ],
      floorFrames: ["tile_floor_house"],
      wallFrontFrame: "tile_wall_front",
      wallOtherFrame: "tile_wall_other",
      tileOverrides: {
        "3,0": "tile_wall_front",
        "8,0": "tile_wall_front",
        "8,1": "tile_wall_front",
        "8,2": "tile_wall_front",
        "8,3": "tile_wall_front",
        "8,4": "tile_wall_front",
        "8,5": "tile_wall_front",
        "8,6": "tile_wall_front",
        "8,7": "tile_wall_front",
        "8,8": "tile_wall_front",
        "8,9": "tile_wall_front"
      },
      spawn: { col: 8, row: 5 },
      portals: [
        { col: 0, row: 4, to: "livingroom", spawn: { col: 9, row: 4 }, label: "Voltar para a sala de estar" }
      ],
      objects: [
        object("obj_fridge", 5.56, 1.6, 2, 3, { solid: true, collision: [0.22, 0, 0.56, 0.5], depthOffset: 3, visualWidth: 25 }),
        object("obj_window", 2, 0.9, 2, 1, { depthOffset: 20, visualWidth: 25 }),
        object("obj_window", 4, 0.9, 2, 1, { depthOffset: 20, visualWidth: 25 }),
        object("obj_table", 6, 4, 2, 1, { solid: true, collision: [-0.45, 0.25, 1.9, 0.3], depthOffset: 3, visualWidth: 70 }),
        object("obj_chair_front", 6, 3.3, 2, 1, { solid: true, collision: [0.3, 0.45, 0.4, 0.4] }),
        object("obj_chair_back", 6, 4.3, 2, 1, { solid: true, collision: [0.3, 0.25, 0.4, 0.4] }),
        object("obj_chair_left", 4.4, 3.9, 2, 1, { solid: true, collision: [0.5, 0.6, 0.4, 0.1] }),
        object("obj_chair_right", 7.6, 3.9, 2, 1, { solid: true, collision: [0.4, 0.6, 0.05, 0.1] }),
        object("obj_sandwich_station", 7.25, 1.6, 3, 2, {
          solid: true,
          collision: [-0.7, 0, 2, 0.5],
          action: "sandwiches",
          label: "Preparar os sanduíches",
          interactionRadius: 82,
          visualWidth: 80
        }),
        object("obj_hutch", 7.5, 6, 2, 3, { solid: true, collision: [-0.1, 0.4, 1.4, 0.5], depthOffset: 3, visualWidth: 65 }),
        object("obj_stove", 6, 6, 1, 1, { solid: true, collision: [0.08, 0.22, 0.84, 0.72] }),
      ]
    },

    zoo: {
      title: "Zoológico — Piquenique",
      width: 30,
      height: 20,
      layout: createZooLayout(),
      floorFrames: ["tile_grass_a", "tile_grass_b"],
      pathFrames: ["tile_concrete_a", "tile_concrete_b"],
      wallFrame: "tile_fence_h",
      wallStyle: "fence",
      spawn: { col: 15, row: 17 },
      portals: [],
      objects: [
        object("obj_tree", 1, 1, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45] }),
        object("obj_tree", 7, 1, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45] }),
        object("obj_tree", 27, 5, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45] }),
        object("obj_tree", 1, 11, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45] }),
        object("obj_tree", 24, 11, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45] }),
        object("obj_bush", 5, 5, 1, 1, { solid: true }),
        object("obj_bush", 10, 3, 1, 1, { solid: true }),
        object("obj_bush", 24, 6, 1, 1, { solid: true }),
        object("obj_bush", 21, 13, 1, 1, { solid: true }),
        object("obj_flower", 5, 12, 1, 1),
        object("obj_flower", 8, 14, 1, 1),
        object("obj_bench", 10, 13, 1, 1, { solid: true, collision: [0.05, 0.35, 0.9, 0.6] }),
        object("obj_sofia", 7, 8, 1, 1, { depthOffset: 2 }),
        object("obj_sofia", 19, 10, 1, 1, { depthOffset: 2 }),
        object("obj_sofia", 21, 14, 1, 1, { depthOffset: 2 }),
        object("obj_fountain", 4, 11, 2, 2, { solid: true, collision: [0.1, 0.35, 0.8, 0.6] }),
        object("obj_picnic_blanket", 13, 8, 4, 2, {
          action: "mixtures",
          label: "Estudar as misturas com as amigas",
          interactionRadius: 104,
          depthOffset: 1
        }),
        object("obj_picnic_basket", 14, 7, 1, 1, { depthOffset: 75 }),
        object("obj_picnic_basket", 16, 9, 1, 1, { depthOffset: 75 }),
        object("obj_sign_animals", 22, 3, 3, 2, { depthOffset: 2 }),
        object("obj_zoo_gate", 22, 0, 4, 3, {
          solid: true,
          collision: [0.04, 0.65, 0.92, 0.3],
          action: "animalsEntrance",
          label: "Entrada da área dos animais",
          interactionRadius: 112,
          depthOffset: 4
        })
      ]
    }
  };

  const MINIGAMES = {
    sandwiches: {
      title: "Preparação dos sanduíches",
      description: "Escolha e combine ingredientes para atender aos pedidos das amigas e revisar os nutrientes dos alimentos."
    },
    puzzle: {
      title: "Quebra-cabeça de Caroline Herschel",
      description: "Arraste as peças para montar a imagem do cometa e descubra a contribuição da astrônoma."
    },
    look: {
      title: "Escolha do look",
      description: "Combine blusa, parte de baixo e calçado para se preparar para um dia caminhando pelo zoológico."
    },
    mixtures: {
      title: "Classificação das misturas",
      description: "Observe alimentos e bebidas do piquenique e classifique-os como misturas homogêneas ou heterogêneas."
    },
    animals: {
      title: "Exploração dos Recintos",
      description: "Identifique os animais do zoológico e seus habitats para encerrar o passeio com chave de ouro!"
    }
  };

  const mobileDirections = { w: false, a: false, s: false, d: false };
  window.ZooGame = null;
  window.ZooMainScene = null;

  // ============================================================
  // 4. CENA PRINCIPAL
  // ============================================================
  class MainScene extends Phaser.Scene {
    constructor() {
      super("MainScene");
      this.currentMapId = "bedroom";
      this.playerState = { x: 0, y: 0, width: PLAYER_SIZE, height: PLAYER_SIZE };
      this.minigameOpen = false;
      this.interactionAnimating = false;
      this.progress = { sandwiches: false, puzzle: false, look: false, phone: false, zoo: false, mixtures: false, animals: false };
      this.transitioning = false;
      this.dialogueOpen = false;
      this.scenarioViews = new Map();
      this.objectInstances = [];
      this.lastHudText = "";
      this.noticeUntil = 0;
      this.noticeMessage = "";
      this.portalLockCooldown = 0;
    }

    preload() {
      for (const [key, path] of Object.entries(TILE_ASSETS)) this.load.image(key, path);
      for (const [key, path] of Object.entries(OBJECT_ASSETS)) this.load.image(key, path);

      for (const outfit of Object.keys(CHARACTER_SPRITES.outfits)) {
        for (const direction of CHARACTER_SPRITES.directions) {
          for (let frame = 0; frame < CHARACTER_SPRITES.frameCount; frame += 1) {
            const path = getCharacterSpriteFile(outfit, direction, "idle", frame);
            this.load.image(`sofia-${outfit}-${direction}-idle-${frame}`, path);
          }

          for (let frame = 1; frame < CHARACTER_SPRITES.frameCount; frame += 1) {
            const walkPath = getCharacterSpriteFile(outfit, direction, "walk", frame);
            const interactionPath = getCharacterSpriteFile(outfit, direction, "interaction", frame);
            this.load.image(`sofia-${outfit}-${direction}-walk-${frame}`, walkPath);
            this.load.image(`sofia-${outfit}-${direction}-interaction-${frame}`, interactionPath);
          }
        }
      }
    }

    create() {
      this.buildAllScenarios();

      const initial = MAPS[this.currentMapId];
      this.playerState.x = initial.spawn.col * TILE_SIZE + (TILE_SIZE - PLAYER_SIZE) / 2;
      this.playerState.y = initial.spawn.row * TILE_SIZE + (TILE_SIZE - PLAYER_SIZE) / 2;

      for (const outfit of Object.keys(CHARACTER_SPRITES.outfits)) {
        for (const direction of CHARACTER_SPRITES.directions) {
          const idleFrames = Array.from({ length: CHARACTER_SPRITES.frameCount }, (_, frame) => ({
            key: `sofia-${outfit}-${direction}-idle-${frame}`
          }));
          const walkFrames = [
            { key: `sofia-${outfit}-${direction}-idle-0` },
            ...Array.from({ length: CHARACTER_SPRITES.frameCount - 1 }, (_, index) => ({
              key: `sofia-${outfit}-${direction}-walk-${index + 1}`
            }))
          ];
          const interactionFrames = [
            { key: `sofia-${outfit}-${direction}-idle-0` },
            ...Array.from({ length: CHARACTER_SPRITES.frameCount - 1 }, (_, index) => ({
              key: `sofia-${outfit}-${direction}-interaction-${index + 1}`
            }))
          ];

          this.anims.create({
            key: `sofia-${outfit}-${direction}-idle`,
            frames: idleFrames,
            frameRate: PLAYER_ANIMATION.idleFrameRate,
            repeat: -1
          });
          this.anims.create({
            key: `sofia-${outfit}-${direction}-walk`,
            frames: walkFrames,
            frameRate: PLAYER_ANIMATION.movementFrameRate,
            repeat: -1
          });
          this.anims.create({
            key: `sofia-${outfit}-${direction}-interaction`,
            frames: interactionFrames,
            frameRate: PLAYER_ANIMATION.interactionFrameRate,
            repeat: 0
          });
        }
      }

      this.playerDirection = "down";
      this.player = this.add.sprite(
        this.playerState.x + PLAYER_SIZE / 2,
        this.playerState.y + PLAYER_SIZE,
        this.getPlayerTexture("down", 0)
      )
        .setOrigin(0.5, 1)
        .setDisplaySize(38, 44)
        .setDepth(100);

      this.idleTime = 0;
      this.currentPlayerState = "idle";

      this.hud = {
        setText: (text) => {
          const label = document.querySelector("#label-cenario");
          const instructions = document.querySelector("#label-instrucoes");
          if (!label || !instructions) return;
          const value = String(text);
          const separator = "  ·  ";
          if (value.startsWith("E  ·  ")) {
            label.textContent = MAPS[this.currentMapId]?.title || "O Curioso Mundo de Sofia";
            instructions.textContent = value;
            return;
          }
          const parts = value.split(separator);
          label.textContent = parts[0] || "O Curioso Mundo de Sofia";
          instructions.textContent = parts.slice(1).join(separator) || "WASD / SETAS: mover  ·  E: interagir";
        }
      };
      this.notice = {
        visible: false,
        setText(text) {
          const element = document.querySelector("#label-aviso");
          if (element) element.textContent = text;
          return this;
        },
        setVisible(visible) {
          this.visible = visible;
          const element = document.querySelector("#label-aviso");
          if (element) element.hidden = !visible;
          return this;
        }
      };

      this.keys = this.input.keyboard.addKeys({
        w: Phaser.Input.Keyboard.KeyCodes.W,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        s: Phaser.Input.Keyboard.KeyCodes.S,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        up: Phaser.Input.Keyboard.KeyCodes.UP,
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        down: Phaser.Input.Keyboard.KeyCodes.DOWN,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        interact: Phaser.Input.Keyboard.KeyCodes.E
      });

      this.game.events.on("minigame:closed", this.onMinigameClosed, this);
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        this.game.events.off("minigame:closed", this.onMinigameClosed, this);
        if (window.ZooMainScene === this) window.ZooMainScene = null;
      });

      window.ZooMainScene = this;
      this.loadScenario(this.currentMapId, initial.spawn);
      const loading = document.querySelector("#loadingOverlay");
      if (loading) loading.hidden = true;
      this.showNotice("Sofia: Hoje vai ser um dia especial no zoológico! Preciso ir logo para a cozinha preparar os sanduíches.", 5200);
    }

    update(_time, delta) {
      if (this.minigameOpen || this.dialogueOpen || this.transitioning) return;

      if (!this.interactionAnimating) {
        this.movePlayer(Math.min(delta, 50) / 1000);
      }

      this.checkPortalCollision();
      this.updateCamera();
      this.updatePlayerDepth();
      this.updateInteractionPrompt();
      this.updateMissionPanel();

      if (
        !this.interactionAnimating &&
        Phaser.Input.Keyboard.JustDown(this.keys.interact)
      ) {
        this.playInteractionAnimation();
      }
    }

    checkPortalCollision() {
      const map = MAPS[this.currentMapId];
      if (!map || !map.portals || this.transitioning) return;
      const playerTile = this.getPlayerTile();

      for (const portal of map.portals) {
        if (portal.col === playerTile.col && portal.row === playerTile.row) {
          if (portal.locked && !(this.progress.sandwiches && this.progress.puzzle && this.progress.look && this.progress.phone)) {
            if (this.time.now > this.portalLockCooldown) {
              this.showNotice("A saída está trancada. Prepare os sanduíches, conclua o quebra-cabeça e o look, depois atenda a ligação das suas amigas.");
              this.portalLockCooldown = this.time.now + 3500;
            }
            return;
          }
          if (portal.to === "zoo") {
            this.transitionToZoo(portal);
          } else {
            this.loadScenario(portal.to, portal.spawn);
          }
          break;
        }
      }
    }

    buildAllScenarios() {
      for (const [mapId, map] of Object.entries(MAPS)) {
        const worldWidth = map.width * TILE_SIZE;
        const worldHeight = map.height * TILE_SIZE;
        const background = this.add.renderTexture(0, 0, worldWidth, worldHeight)
          .setOrigin(0, 0)
          .setDepth(0)
          .setVisible(false);

        const objectInstances = [];

        for (let row = 0; row < map.height; row += 1) {
          for (let col = 0; col < map.width; col += 1) {
            const symbol = map.layout[row][col];
            const key = this.getTileTexture(map, symbol, row, col);

            if (symbol === "#") {
              const sprite = this.add.image(
                col * TILE_SIZE + TILE_SIZE / 2,
                (row + 1) * TILE_SIZE,
                key
              ).setOrigin(0.5, 1);

              const sourceWidth = sprite.width || TILE_SIZE;
              sprite.setScale(TILE_SIZE / sourceWidth);
              sprite.setDepth((row + 1) * TILE_SIZE + 1).setVisible(false);

              const definition = {
                sprite: key,
                col,
                row,
                w: 1,
                h: 1,
                solid: true,
                collision: null,
                action: null,
                label: "",
                depthOffset: 1,
                kind: "wall"
              };
              const instance = {
                mapId,
                definition,
                sprite,
                x: col * TILE_SIZE + TILE_SIZE / 2,
                y: (row + 1) * TILE_SIZE,
                width: TILE_SIZE,
                height: sprite.displayHeight,
                collider: null
              };
              objectInstances.push(instance);
              this.objectInstances.push(instance);
              continue;
            }

            background.stamp(key, null, col * TILE_SIZE, row * TILE_SIZE, {
              originX: 0,
              originY: 0
            });
          }
        }
        background.render();

        for (const definition of map.objects) {
          const footprintWidth = definition.w * TILE_SIZE;
          const footprintHeight = definition.h * TILE_SIZE;
          const x = definition.col * TILE_SIZE + footprintWidth / 2;
          const groundY = (definition.row + definition.h) * TILE_SIZE;
          const sprite = this.add.image(x, groundY, definition.sprite)
            .setOrigin(0.5, 1);

          const sourceWidth = sprite.width || footprintWidth;
          const sourceHeight = sprite.height || footprintHeight;
          const hasVisualWidth = Number.isFinite(definition.visualWidth);
          const hasVisualHeight = Number.isFinite(definition.visualHeight);
          let visualWidth;
          let visualHeight;

          if (hasVisualWidth && hasVisualHeight) {
            visualWidth = definition.visualWidth;
            visualHeight = definition.visualHeight;
          } else if (hasVisualWidth) {
            visualWidth = definition.visualWidth;
            visualHeight = visualWidth * sourceHeight / sourceWidth;
          } else if (hasVisualHeight) {
            visualHeight = definition.visualHeight;
            visualWidth = visualHeight * sourceWidth / sourceHeight;
          } else {
            visualWidth = footprintWidth;
            visualHeight = visualWidth * sourceHeight / sourceWidth;
          }

          sprite.setDisplaySize(visualWidth, visualHeight)
            .setDepth(groundY + definition.depthOffset)
            .setVisible(false);

          const collider = definition.solid
            ? this.createObjectCollider(definition)
            : null;

          const instance = {
            mapId,
            definition,
            sprite,
            x,
            y: groundY,
            width: footprintWidth,
            height: footprintHeight,
            collider
          };
          objectInstances.push(instance);
          this.objectInstances.push(instance);
        }

        this.scenarioViews.set(mapId, { background, objectInstances });
      }
    }

    getTileTexture(map, symbol, row, col) {
      const override = map.tileOverrides?.[`${row},${col}`];
      if (override) {
        return override;
      }
      if (symbol === "#") {
        if (map.wallStyle === "fence") {
          const isTop = row === 0;
          const isBottom = row === map.height - 1;
          const isLeft = col === 0;
          const isRight = col === map.width - 1;

          if (isTop && isLeft) return "tile_fence_top_left";
          if (isTop && isRight) return "tile_fence_top_right";
          if (isBottom && isLeft) return "tile_fence_bottom_left";
          if (isBottom && isRight) return "tile_fence_bottom_right";

          if (isTop || isBottom) return "tile_fence_h";
          if (isLeft) return "tile_fence_v_left";
          if (isRight) return "tile_fence_v_right";
        }
        if (row === 1 && col > 0 && col < map.width - 1) {
          return map.wallFrontFrame;
        }
        return map.wallOtherFrame;
      }
      if (symbol === "R") {
        const rug = map.rugFrames;
        const top = map.layout[row - 1]?.[col] !== "R";
        const bottom = map.layout[row + 1]?.[col] !== "R";
        const left = map.layout[row]?.[col - 1] !== "R";
        const right = map.layout[row]?.[col + 1] !== "R";
        if (top && left) return rug.topLeft;
        if (top && right) return rug.topRight;
        if (bottom && left) return rug.bottomLeft;
        if (bottom && right) return rug.bottomRight;
        if (top) return rug.top;
        if (bottom) return rug.bottom;
        if (left) return rug.left;
        if (right) return rug.right;
        return rug.center;
      }
      if (symbol === "p") {
        const frames = map.pathFrames || ["tile_concrete_a", "tile_concrete_b"];
        return frames[(row * 3 + col * 5) % frames.length];
      }
      if (symbol === "D") {
        const frames = map.floorFrames;
        return frames[(row + col) % frames.length];
      }
      const frames = map.floorFrames;
      return frames[(row * 7 + col * 3) % frames.length];
    }

    createObjectCollider(definition) {
      const left = definition.col * TILE_SIZE;
      const top = definition.row * TILE_SIZE;
      const width = definition.w * TILE_SIZE;
      const height = definition.h * TILE_SIZE;
      const fraction = definition.collision || [0.08, 0.2, 0.84, 0.72];
      return {
        x: left + fraction[0] * width,
        y: top + fraction[1] * height,
        width: fraction[2] * width,
        height: fraction[3] * height
      };
    }

    loadScenario(mapId, spawn = null) {
      const map = MAPS[mapId];
      const view = this.scenarioViews.get(mapId);
      if (!map || !view) {
        console.error(`Cenário "${mapId}" não encontrado.`);
        return;
      }

      this.currentMapId = mapId;
      for (const [id, scenarioView] of this.scenarioViews.entries()) {
        const active = id === mapId;
        scenarioView.background.setVisible(active);
        for (const item of scenarioView.objectInstances) item.sprite.setVisible(active);
      }

      const position = spawn || map.spawn;
      this.playerState.x = position.col * TILE_SIZE + (TILE_SIZE - PLAYER_SIZE) / 2;
      this.playerState.y = position.row * TILE_SIZE + (TILE_SIZE - PLAYER_SIZE) / 2;
      this.updatePlayerVisualPosition();

      this.cameras.main.setZoom(this.getMapZoom(map));
      this.updateCamera();
      this.setHudText(`${map.title}  ·  WASD/SETAS mover  ·  E interagir`);
      this.releaseAllDirections();
    }

    getCurrentOutfit() {
      return this.progress.look ? "common" : "pijama";
    }

    getPlayerTexture(direction = this.playerDirection, frame = 0) {
      return `sofia-${this.getCurrentOutfit()}-${direction}-idle-${frame}`;
    }

    refreshPlayerAppearance() {
      if (!this.player) return;
      this.player.anims.stop();
      this.currentPlayerState = "idle";
      this.idleTime = 0;
      this.player.setTexture(this.getPlayerTexture(this.playerDirection, 0));
    }

    movePlayer(deltaSeconds) {
      let dx = 0;
      let dy = 0;

      const left = this.keys.a.isDown || this.keys.left.isDown || mobileDirections.a;
      const right = this.keys.d.isDown || this.keys.right.isDown || mobileDirections.d;
      const up = this.keys.w.isDown || this.keys.up.isDown || mobileDirections.w;
      const down = this.keys.s.isDown || this.keys.down.isDown || mobileDirections.s;

      if (left) dx -= 1;
      if (right) dx += 1;
      if (up) dy -= 1;
      if (down) dy += 1;

      if (dx === 0 && dy === 0) {
        this.idleTime += deltaSeconds;

        if (this.idleTime >= PLAYER_ANIMATION.idleDelay) {
          const idleKey = `sofia-${this.getCurrentOutfit()}-${this.playerDirection}-idle`;
          if (this.currentPlayerState !== "idle" || this.player.anims.currentAnim?.key !== idleKey) {
            this.player.play(idleKey);
            this.currentPlayerState = "idle";
          }
        } else if (this.currentPlayerState !== "idle-wait") {
          this.player.anims.stop();
          this.player.setTexture(this.getPlayerTexture(this.playerDirection, 0));
          this.currentPlayerState = "idle-wait";
        }
        return;
      }

      this.idleTime = 0;

      let direction;
      if (dy > 0 && dx !== 0) direction = "down-right";
      else if (dy < 0 && dx !== 0) direction = "up-right";
      else if (dy > 0) direction = "down";
      else if (dy < 0) direction = "up";
      else direction = "right";

      this.playerDirection = direction;
      const animationKey = `sofia-${this.getCurrentOutfit()}-${direction}-walk`;

      this.player.setFlipX(dx < 0);

      if (this.currentPlayerState !== "walk" || this.player.anims.currentAnim?.key !== animationKey) {
        this.player.play(animationKey);
        this.currentPlayerState = "walk";
      }

      const magnitude = Math.hypot(dx, dy) || 1;
      const stepX = (dx / magnitude) * PLAYER_SPEED * deltaSeconds;
      const stepY = (dy / magnitude) * PLAYER_SPEED * deltaSeconds;
      const state = this.playerState;

      if (!this.collidesAt(state.x + stepX, state.y)) state.x += stepX;
      if (!this.collidesAt(state.x, state.y + stepY)) state.y += stepY;

      this.updatePlayerVisualPosition();
    }

    playInteractionAnimation() {
      if (this.interactionAnimating) return;

      this.interactionAnimating = true;
      this.idleTime = 0;
      this.player.anims.stop();

      const outfit = this.getCurrentOutfit();
      const direction = this.playerDirection;
      const animationKey = `sofia-${outfit}-${direction}-interaction`;
      const wasFlipped = this.player.flipX;

      this.player.setFlipX(wasFlipped);
      this.player.play(animationKey);
      this.currentPlayerState = "interaction";

      this.player.once("animationcomplete", (animation) => {
        if (animation.key !== animationKey) return;

        this.player.anims.stop();
        this.player.setTexture(this.getPlayerTexture(this.playerDirection, 0));
        this.currentPlayerState = "idle-wait";
        this.idleTime = 0;
        this.interactionAnimating = false;
        this.interact();
      });
    }

    collidesAt(x, y) {
      const map = MAPS[this.currentMapId];
      if (!map) return true;
      const right = x + this.playerState.width - 1;
      const bottom = y + this.playerState.height - 1;
      const firstCol = Math.floor(x / TILE_SIZE);
      const lastCol = Math.floor(right / TILE_SIZE);
      const firstRow = Math.floor(y / TILE_SIZE);
      const lastRow = Math.floor(bottom / TILE_SIZE);

      for (let row = firstRow; row <= lastRow; row += 1) {
        for (let col = firstCol; col <= lastCol; col += 1) {
          if (row < 0 || row >= map.height || col < 0 || col >= map.width) return true;
          if (map.layout[row][col] === "#") return true;
        }
      }

      for (const item of this.objectInstances) {
        if (item.mapId !== this.currentMapId || !item.collider) continue;
        const box = item.collider;
        const overlaps = x < box.x + box.width &&
          x + this.playerState.width > box.x &&
          y < box.y + box.height &&
          y + this.playerState.height > box.y;
        if (overlaps) return true;
      }
      return false;
    }

    updatePlayerVisualPosition() {
      this.player.setPosition(
        this.playerState.x + this.playerState.width / 2,
        this.playerState.y + this.playerState.height
      );
    }

    updatePlayerDepth() {
      this.player.setDepth(this.playerState.y + this.playerState.height);
    }

    getMapZoom(map) {
      const worldWidth = map.width * TILE_SIZE;
      const worldHeight = map.height * TILE_SIZE;
      const fitX = VIEW_WIDTH / worldWidth;
      const fitY = VIEW_HEIGHT / worldHeight;
      if (worldWidth <= VIEW_WIDTH && worldHeight <= VIEW_HEIGHT) {
        return Math.min(fitX, fitY) * RENDER_SCALE;
      }
      return RENDER_SCALE;
    }

    updateCamera() {
      const map = MAPS[this.currentMapId];
      if (!map) return;

      const camera = this.cameras.main;
      const worldWidth = map.width * TILE_SIZE;
      const worldHeight = map.height * TILE_SIZE;

      const visibleWidth = camera.width / camera.zoom;
      const visibleHeight = camera.height / camera.zoom;
      const centerX = this.playerState.x + this.playerState.width / 2;
      const centerY = this.playerState.y + this.playerState.height / 2;

      const mapFitsX = worldWidth <= visibleWidth;
      const mapFitsY = worldHeight <= visibleHeight;
      const centeredX = (worldWidth - visibleWidth) / 2;
      const centeredY = (worldHeight - visibleHeight) / 2;
      const minX = mapFitsX ? centeredX : 0;
      const minY = mapFitsY ? centeredY : 0;
      const boundsWidth = mapFitsX ? visibleWidth : worldWidth;
      const boundsHeight = mapFitsY ? visibleHeight : worldHeight;

      camera.setBounds(minX, minY, boundsWidth, boundsHeight);

      const x = mapFitsX
        ? centeredX
        : Phaser.Math.Clamp(centerX - visibleWidth / 2, 0, worldWidth - visibleWidth);
      const y = mapFitsY
        ? centeredY
        : Phaser.Math.Clamp(centerY - visibleHeight / 2, 0, worldHeight - visibleHeight);

      camera.setScroll(
        x - (camera.width - visibleWidth) / 2,
        y - (camera.height - visibleHeight) / 2
      );
    }

    getPlayerTile() {
      const centerX = this.playerState.x + this.playerState.width / 2;
      const centerY = this.playerState.y + this.playerState.height / 2;
      const col = Math.floor(centerX / TILE_SIZE);
      const row = Math.floor(centerY / TILE_SIZE);
      return { col, row };
    }

    getNearbyTarget() {
      const px = this.playerState.x + this.playerState.width / 2;
      const py = this.playerState.y + this.playerState.height / 2;
      let best = null;
      let bestDistance = Infinity;

      for (const item of this.objectInstances) {
        if (item.mapId !== this.currentMapId || !item.definition.action) continue;
        const dx = px - item.x;
        const dy = py - item.y;
        const distance = Math.hypot(dx, dy);
        const radius = item.definition.interactionRadius || Math.max(item.width, item.height) / 2 + TILE_SIZE;
        if (distance <= radius && distance < bestDistance) {
          best = { type: "object", action: item.definition.action, label: item.definition.label, distance };
          bestDistance = distance;
        }
      }
      return best;
    }

    updateInteractionPrompt() {
      const map = MAPS[this.currentMapId];
      const target = this.getNearbyTarget();
      let text = `${map.title}  ·  WASD/SETAS mover  ·  E interagir`;
      if (target) text = `E  ·  ${target.label}`;
      this.setHudText(text);
      if (this.notice.visible && this.time.now > this.noticeUntil) this.notice.setVisible(false);
    }

    setHudText(text) {
      if (text === this.lastHudText || !this.hud) return;
      this.hud.setText(text);
      this.lastHudText = text;
    }

    showNotice(message, duration = 2600) {
      this.noticeMessage = message;
      this.noticeUntil = this.time.now + duration;
      this.notice.setText(message).setVisible(true);
    }

    updateMissionPanel() {
      const panel = document.querySelector("#painel-missoes");
      if (!panel) return;

      const missions = [
        { key: "sandwiches", text: "Ir para a cozinha e preparar os sanduíches" },
        { key: "puzzle", text: "Ir até a sala de estar montar o quebra-cabeça" },
        { key: "look", text: "Ir ao guarda-roupa e escolher o look" },
        { key: "phone", text: "Atender a ligação das amigas no quarto" },
        { key: "zoo", text: "Sair de casa para o zoológico" },
        { key: "mixtures", text: "Estudar as misturas com as amigas no piquenique" },
        { key: "animals", text: "Siga uma das amigas até o portão de entrada da área dos animais" }
      ];

      const currentMission = missions.find(
        mission => !this.progress[mission.key]
      );

      const content = currentMission
        ? `<span>MISSÃO ATUAL</span><p>${currentMission.text}</p>`
        : `<span>MISSÕES</span><p>Todas as missões concluídas!</p>`;

      if (panel.dataset.content !== content) {
        panel.innerHTML = content;
        panel.dataset.content = content;
      }
    }

    interact() {
      if (this.minigameOpen) return;
      const target = this.getNearbyTarget();
      if (!target) {
        this.showNotice("Chegue mais perto de um objeto.");
        return;
      }

      switch (target.action) {
        case "sandwiches":
          if (this.progress.sandwiches) { this.showNotice("Os sanduíches já estão prontos!"); break; }
          this.progress.sandwiches = true;
          this.showNotice("Sofia: Prontinho! Sanduíches preparados. Agora posso continuar lendo meu livro na sala.", 4200);
          break;
        case "puzzle":
          if (!this.progress.sandwiches) { this.showNotice("Primeiro, vá à cozinha e prepare os sanduíches."); break; }
          if (this.progress.puzzle) { this.showNotice("O quebra-cabeça já está montado."); break; }
          this.openMinigame(target.action);
          break;
        case "look":
          if (!this.progress.puzzle) { this.showNotice("Antes de escolher o look, termine o quebra-cabeça na sala de estar."); break; }
          if (this.progress.look) { this.showNotice("Você já escolheu seu look!"); break; }
          this.openMinigame(target.action);
          break;
        case "phone":
          if (!this.progress.puzzle || !this.progress.look) { this.showNotice("Sofia: O telefone não está tocando."); break; }
          if (this.progress.phone) { this.showNotice("Sofia: Até já, meninas! Estou indo encontrar vocês."); break; }
          this.progress.phone = true;
          this.showNotice("Sofia: Oi, meninas! Já estou pronta e com os sanduíches.\nAmiga: Estamos esperando você no zoológico!\nSofia: Estou a caminho!", 6500);
          break;
        case "mixtures":
          if (this.progress.mixtures) {
            this.showNotice("As misturas já foram estudadas com as amigas!");
            break;
          }
          this.playPreMixturesCutscene();
          break;
        case "animalsEntrance":
          if (!this.progress.mixtures) {
            this.showNotice("Termine de estudar as misturas com as amigas no piquenique primeiro.");
            break;
          }
          if (this.progress.animals) {
            this.showNotice("A área dos animais já foi concluída!");
            break;
          }
          this.openMinigame("animals");
          break;
        default:
          this.showNotice("Esta interação ainda está sendo preparada.");
      }
    }

    // Ponto de Pausa 2: Vídeo de interação com as amigas antes do minigame de misturas
    playPreMixturesCutscene() {
      this.dialogueOpen = true;
      this.releaseAllDirections();

      const friendsVideo = getElement("#friendsVideo");
      if (!friendsVideo) {
        this.dialogueOpen = false;
        this.openMinigame("mixtures");
        return;
      }

      friendsVideo.style.display = "block";
      friendsVideo.play().catch(() => {
        friendsVideo.style.display = "none";
        this.dialogueOpen = false;
        this.openMinigame("mixtures");
      });

      friendsVideo.onended = () => {
        friendsVideo.style.display = "none";
        this.dialogueOpen = false;
        this.openMinigame("mixtures");
      };
    }

    openMinigame(minigameId) {
      const data = MINIGAMES[minigameId];
      if (!data) {
        this.showNotice("Este minigame ainda não foi configurado.");
        return;
      }
      this.minigameOpen = true;
      this.releaseAllDirections();
      document.body.classList.add("em-minigame");
      const custom = (window.MINIGAME_SCENES || []).find((m) => m.id === minigameId);
      this.scene.launch(custom ? custom.key : "MiniGameScene", { minigameId, ...data });
      this.scene.pause();
    }

    onMinigameClosed(minigameId, completed = true) {
      this.minigameOpen = false;
      document.body.classList.remove("em-minigame");
      if (!completed) return;
      if (minigameId === "puzzle") {
        this.progress.puzzle = true;
        this.showNotice("Quebra-cabeça concluído! Agora vá ao quarto e escolha seu look.", 4200);
      } else if (minigameId === "look") {
        this.progress.look = true;
        this.refreshPlayerAppearance();
        this.showNotice("Look escolhido! Agora atenda o celular na mesa do quarto ao lado da cama.", 4200);
      } else if (minigameId === "mixtures") {
        this.progress.mixtures = true;
        this.showNotice("Parabéns! Agora siga uma das amigas até o portão de entrada da área dos animais.", 5000);
      } else if (minigameId === "animals") {
        this.progress.animals = true;
        this.playFinalAnimationAndCredits();
      }
    }

    transitionToZoo(portal) {
      if (this.transitioning) return;
      this.transitioning = true;
      this.progress.zoo = true;
      this.showNotice("Sofia está a caminho do zoológico...", 2000);
      this.cameras.main.fadeOut(450, 45, 58, 159);
      this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
        this.loadScenario(portal.to, portal.spawn);
        this.cameras.main.fadeIn(600, 45, 58, 159);
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, () => {
          this.transitioning = false;
          this.showNotice("Zoológico! Sofia encontrou suas amigas. Vamos começar o piquenique!", 4200);
        });
      });
    }

    // Ponto de Pausa 3: Vídeo final seguido pelos créditos nomeados como Credits
    playFinalAnimationAndCredits() {
      this.dialogueOpen = true;
      this.releaseAllDirections();

      const finalVideo = getElement("#finalVideo");
      if (!finalVideo) {
        this.playCredits();
        return;
      }

      finalVideo.style.display = "block";
      finalVideo.play().catch(() => {
        finalVideo.style.display = "none";
        this.playCredits();
      });

      finalVideo.onended = () => {
        finalVideo.style.display = "none";
        this.playCredits();
      };
    }

    playCredits() {
      const overlay = document.querySelector("#endingOverlay");
      if (!overlay) {
        this.dialogueOpen = false;
        return;
      }
      overlay.hidden = false;
      overlay.innerHTML = `
        <div class="credits-container">
          <div class="credits-scroll" id="scrollContent">
            <h1>O CURIOSO MUNDO DE SOFIA</h1>
            <p>Parabéns por completar esta jornada incrível de aprendizado, amizade e descobertas!</p>
            
            <h2>CRÉDITOS DE DESENVOLVIMENTO</h2>
            <p><strong>Direção Criativa</strong><br>Equipe O Curioso Mundo de Sofia</p>
            <p><strong>Design de Jogos & Programação</strong><br>Phaser & Engine de IA</p>
            <p><strong>Roteiro & História</strong><br>Aventura Educativa e Interativa</p>
            
            <h2>AGRADECIMENTOS ESPECIAIS</h2>
            <p>Às amigas Duda, Carol e Stephany por tornarem o piquenique inesquecível.</p>
            <p>A Caroline Herschel pela inspiração astronômica.</p>
            <p>A você por jogar e acompanhar a história até o fim!</p>
            
            <h1 style="margin-top: 60px;">FIM</h1>
          </div>
        </div>
        <button id="fecharCreditos" type="button">SAIR PARA O MENU</button>
      `;

      setTimeout(() => {
        const btn = overlay.querySelector("#fecharCreditos");
        if (btn) btn.style.display = "block";
        btn.addEventListener("click", () => {
          window.location.reload();
        }, { once: true });
      }, 24000);
    }

    releaseAllDirections() {
      for (const key of Object.keys(mobileDirections)) mobileDirections[key] = false;
    }
  }

  // ============================================================
  // 5. INTEGRAÇÃO DOS MINIGAMES
  // ============================================================
  class MiniGameScene extends Phaser.Scene {
    constructor() {
      super("MiniGameScene");
    }

    init(data) {
      this.dataForMinigame = data || {};
    }

    create() {
      this.cameras.main.setZoom(RENDER_SCALE).centerOn(VIEW_WIDTH / 2, VIEW_HEIGHT / 2);
      const { title = "Minigame", description = "" } = this.dataForMinigame;
      this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 28, VIEW_HEIGHT - 28, COLORS.blue)
        .setStrokeStyle(4, COLORS.white);
      this.add.rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH - 44, VIEW_HEIGHT - 44, COLORS.purple, 0.65)
        .setStrokeStyle(2, COLORS.pink);

      this.add.text(VIEW_WIDTH / 2, 70, title, {
        fontFamily: '"Alagard", monospace',
        fontSize: "23px",
        color: "#FFFFFF",
        align: "center",
        wordWrap: { width: VIEW_WIDTH - 70 }
      }).setOrigin(0.5);

      this.add.text(VIEW_WIDTH / 2, 165, `${description}\n\nO espaço de integração está pronto para receber a mecânica.`, {
        fontFamily: '"Pixelify Sans", monospace',
        fontSize: "11px",
        color: "#FFFFFF",
        align: "center",
        lineSpacing: 7,
        wordWrap: { width: VIEW_WIDTH - 90 }
      }).setOrigin(0.5);

      const back = this.add.text(VIEW_WIDTH / 2, VIEW_HEIGHT - 58, "[ ESC / ENTER ] VOLTAR AO CENÁRIO", {
        fontFamily: '"Pixelify Sans", monospace',
        fontSize: "10px",
        color: "#FFFFFF",
        backgroundColor: "#8E44AD",
        padding: { x: 10, y: 9 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      back.on("pointerdown", () => this.close());

      this.keys = this.input.keyboard.addKeys({
        esc: Phaser.Input.Keyboard.KeyCodes.ESC,
        enter: Phaser.Input.Keyboard.KeyCodes.ENTER
      });
    }

    update() {
      if (Phaser.Input.Keyboard.JustDown(this.keys.esc) ||
        Phaser.Input.Keyboard.JustDown(this.keys.enter)) {
        this.close();
      }
    }

    close() {
      this.game.events.emit("minigame:closed", this.dataForMinigame.minigameId);
      this.scene.stop();
      this.scene.resume("MainScene");
    }
  }

  // ============================================================
  // 6. CONTROLES HTML: TELA INICIAL, MODO MOBILE E ORIENTAÇÃO
  // ============================================================
  let mode = navigator.maxTouchPoints > 0 ? "mobile" : "pc";
  let gameStarted = false;
  let orientationLockRequested = false;

  const getElement = (selector) => document.querySelector(selector);

  function releaseMobileDirections() {
    for (const key of Object.keys(mobileDirections)) mobileDirections[key] = false;
  }

  function setMobileMode(enabled) {
    mode = enabled ? "mobile" : "pc";
    getElement("#controlesMobile").style.display = enabled ? "block" : "none";
    getElement("#trocarModo").textContent = enabled ? "Modo: Mobile" : "Modo: PC";
    getElement("#container-jogo").classList.toggle("modo-mobile", enabled);
    if (!enabled) releaseMobileDirections();
    updateOrientationNotice();
  }

  function requestLandscape() {
    if (mode !== "mobile" || orientationLockRequested) return;
    const orientation = screen.orientation;
    if (!orientation || typeof orientation.lock !== "function") return;

    try {
      const result = orientation.lock("landscape");
      if (result && typeof result.catch === "function") {
        result.catch(() => { });
      }
      orientationLockRequested = true;
    } catch (_error) { }
  }

  function requestFullscreen() {
    if (mode !== "mobile") return;
    const root = document.documentElement;
    const request = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
    if (!request || document.fullscreenElement || document.webkitFullscreenElement) return;
    try {
      const result = request.call(root);
      if (result && typeof result.catch === "function") {
        result.catch(() => { });
      }
    } catch (_error) { }
  }

  function updateAppHeight() {
    const height = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    document.documentElement.style.setProperty("--app-h", `${Math.round(height)}px`);
  }

  function updateOrientationNotice() {
    const portrait = window.innerHeight > window.innerWidth;
    const show = mode === "mobile" && portrait;
    getElement("#aviso-orientacao").style.display = show ? "flex" : "none";
    getElement("#telaInicial").style.visibility = show ? "hidden" : "";
    getElement("#container-jogo").style.visibility = show ? "hidden" : "";
  }

  function createGame() {
    if (window.ZooGame || !window.Phaser) return;

    const config = {
      type: Phaser.AUTO,
      parent: "game-host",
      width: VIEW_WIDTH * RENDER_SCALE,
      height: VIEW_HEIGHT * RENDER_SCALE,
      backgroundColor: "#2D3A9F",
      pixelArt: true,
      antialias: false,
      roundPixels: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: VIEW_WIDTH * RENDER_SCALE,
        height: VIEW_HEIGHT * RENDER_SCALE
      },
      render: { pixelArt: true, antialias: false },
      scene: [MainScene, MiniGameScene, ...(window.MINIGAME_SCENES || []).map((m) => m.scene)]
    };

    window.ZooGame = new Phaser.Game(config);
    window.ZooGame.events.once("destroy", () => {
      const loading = document.querySelector("#loadingOverlay");
      if (loading) loading.hidden = true;
    });
  }

  async function iniciarJogoReal() {
    const loading = getElement("#loadingOverlay");
    if (loading) loading.hidden = false;
    getElement("#container-jogo").classList.remove("aguardando-inicio");

    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.all([
          document.fonts.load('16px "Alagard"'),
          document.fonts.load('16px "Pixelify Sans"'),
          document.fonts.ready
        ]);
      } catch (_e) { }
    }

    createGame();
    requestLandscape();
    updateOrientationNotice();
  }

  // Ponto de Pausa 1: Vídeo de introdução após clicar no botão iniciar do menu
  getElement("#botaoIniciar").addEventListener("click", async () => {
    if (gameStarted) return;

    if (window.location.protocol === "file:") {
      window.alert(
        "Abra este jogo por um servidor local para carregar os sprites.\n\n" +
        "No Windows, execute start-server.bat nesta pasta.\n" +
        "Ou rode: python -m http.server 8000\n" +
        "Depois acesse http://localhost:8000."
      );
      return;
    }

    gameStarted = true;
    requestFullscreen();

    const telaInicial = getElement("#telaInicial");
    telaInicial.style.transition = "opacity 0.6s ease";
    telaInicial.style.opacity = "0";

    setTimeout(() => {
      telaInicial.style.display = "none";

      const introVideo = getElement("#introVideo");
      if (!introVideo) {
        iniciarJogoReal();
        return;
      }

      introVideo.style.display = "block";
      introVideo.play().catch(() => {
        introVideo.style.display = "none";
        iniciarJogoReal();
      });

      introVideo.onended = () => {
        introVideo.style.display = "none";
        iniciarJogoReal();
      };
    }, 600);
  });

  getElement("#trocarModo").addEventListener("click", () => {
    setMobileMode(mode !== "mobile");
    requestLandscape();
  });

  document.querySelectorAll("#controlesMobile button[data-direcao]").forEach((button) => {
    const direction = button.dataset.direcao;
    const press = (event) => {
      event.preventDefault();
      mobileDirections[direction] = true;
      if (button.setPointerCapture && event.pointerId !== undefined) {
        try { button.setPointerCapture(event.pointerId); } catch (_error) { }
      }
    };
    const release = (event) => {
      if (event) event.preventDefault();
      mobileDirections[direction] = false;
    };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
    button.addEventListener("contextmenu", (event) => event.preventDefault());
  });

  getElement("#botaoInteragir").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    window.ZooMainScene?.interact();
  });
  getElement("#botaoInteragir").addEventListener("contextmenu", (event) => event.preventDefault());

  window.addEventListener("blur", releaseMobileDirections);
  updateAppHeight();
  window.addEventListener("resize", updateAppHeight);
  window.addEventListener("orientationchange", () => setTimeout(updateAppHeight, 250));
  document.addEventListener("fullscreenchange", updateAppHeight);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", updateAppHeight);
  window.addEventListener("resize", updateOrientationNotice);
  window.addEventListener("orientationchange", () => {
    updateOrientationNotice();
    requestLandscape();
  });
  window.addEventListener("load", () => {
    setMobileMode(mode === "mobile");
    updateOrientationNotice();
  });
})();