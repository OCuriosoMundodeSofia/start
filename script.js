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
    tile_concrete: "assets/sprites/tiles/concrete.png",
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
    obj_desk2: "assets/sprites/objects/desk2.png",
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
    obj_sandwich_station2: "assets/sprites/objects/sandwich_station2.png",
    obj_window: "assets/sprites/objects/window.png",
    obj_hutch: "assets/sprites/objects/hutch.png",
    obj_stove: "assets/sprites/objects/stove.png",
    obj_tree: "assets/sprites/objects/tree.png",
    obj_bush: "assets/sprites/objects/bush.png",
    obj_bench_zoo1: "assets/sprites/objects/bench_zoo1.png",
    obj_seat_laysla: "assets/sprites/objects/seat_laysla.png",
    obj_seat_duda: "assets/sprites/objects/seat_duda.png",
    obj_seat_horizontal: "assets/sprites/objects/seat_horizontal.png",
    obj_bench_zoo2: "assets/sprites/objects/bench_zoo2.png",
    obj_seat_carl: "assets/sprites/objects/seat_carl.png",
    obj_seat_ellie: "assets/sprites/objects/seat_ellie.png",
    obj_bench_zoo3: "assets/sprites/objects/bench_zoo3.png",
    obj_seat_madHatter: "assets/sprites/objects/seat_madHatter.png",
    obj_seat_left: "assets/sprites/objects/seat_left.png",
    obj_zoo_gate: "assets/sprites/objects/zoo_gate.png",
    obj_sign_animals: "assets/sprites/objects/sign_animals.png",
    obj_flower: "assets/sprites/objects/flower.png",
    obj_sofia: "assets/sprites/objects/sofia_bottom.png",
    obj_cat1: "assets/sprites/objects/cat1.png",
    obj_cat2: "assets/sprites/objects/cat2.png",
    obj_cat3: "assets/sprites/objects/cat3.png",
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

  // Amigas: mesmo padrão de diretórios e quadros da Sofia (0-3).
  const FRIENDS = ["duda", "laysla"];
  function getFriendSpriteFile(name, direction, state, frame) {
    const folder = state === "walk" ? "walk" : "default";
    const suffix = direction === "down" ? "" : `-${direction}`;
    return `assets/sprites/characters/${name}/${folder}/${name}${suffix}${frame}.png`;
  }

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
    grid[height - 1][15] = "D";

    // Circuito semelhante à referência, usando apenas os tiles de caminho já existentes.
    // Duas passagens horizontais são ligadas pelas laterais do zoológico.
    for (let col = 4; col <= 25; col += 1) {
      grid[5][col] = "p";
      grid[15][col] = "p";
    }
    for (let row = 1; row <= 15; row += 1) grid[row][4] = "p";
    for (let row = 5; row <= 15; row += 1) grid[row][25] = "p";
    // A entrada inferior continua ligada ao circuito e ao spawn original.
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
        object("obj_space_poster_2", 5.5, 0.73, 2, 1, { depthOffset: 20, action: "extraAstronomia", label: "Observar o pôster espacial", interactionRadius: 44 }),
        object("obj_desk", 3.5, 1.4, 2, 1, {
          solid: true,
          collision: [0.08, 0.2, 0.84, 0.72],
          action: "phone",
          label: "Atender a ligação da amiga",
          interactionRadius: 18,
          visualWidth: 50
        }),
        object("obj_door_open_front", 4, 7, 1, 1, { depthOffset: 3 }),
        object("obj_cat_decoration", 0.8, 5.5, 1, 1, { depthOffset: 20, visualWidth: 20 }),
        object("obj_books", 7.2, 5, 1, 1, { depthOffset: 20, visualWidth: 20, solid: true, collision: [0.15, 0.12, 0.75, 0.85], action: "extraComputacao", label: "Explorar os livros", interactionRadius: 18 }),
        object("obj_bed", 1.5, 2.2, 2, 2, { solid: true, collision: [0.14, 0.02, 1.1, 0.7], visualWidth: 50 }),
        object("obj_wardrobe", 7, 1.6, 2, 2, {
          solid: true,
          collision: [0.05, 0.14, 0.9, 0.82],
          action: "look",
          label: "Escolher o look",
          interactionRadius: 18,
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
          interactionRadius: 18,
          visualWidth: 60
        }),
        object("obj_armchair", 1, 3.4, 1, 1, { solid: true, collision: [-0.3, 0.1, 1.1, 0.7] }),
        object("obj_portrait", 5.4, 0.8, 2, 1, { depthOffset: 20, visualWidth: 20 }),
        object("obj_tv", 3, 6, 2, 1, { solid: true, collision: [-0.3, 0.1, 1.55, 0.7], visualWidth: 60 }),
        object("obj_living_room_table", 9, 1.7, 1, 1, { depthOffset: 3, solid: true, collision: [0.17, 0.1, 0.55, 0.7], action: "extraEngenharia", label: "Examinar a mesinha", interactionRadius: 18 }),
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
          collision: [-0.7, 0, 2, 1],
          action: "sandwiches",
          label: "Preparar os sanduíches",
          interactionRadius: 0.5,
          visualWidth: 80
        }),
        object("obj_hutch", 7.5, 6, 2, 3, { solid: true, collision: [-0.1, 0.4, 1.4, 0.5], depthOffset: 3, visualWidth: 65 }),
        object("obj_stove", 6, 6, 1, 1, { solid: true, collision: [0.08, 0.22, 0.84, 0.72] }),
      ]
    },

    zoo: {
      title: "Zoológico - Piquenique",
      width: 30,
      height: 20,
      layout: createZooLayout(),
      floorFrames: ["tile_grass_a", "tile_grass_b"],
      pathFrames: ["tile_concrete"],
      wallFrame: "tile_fence_h",
      wallStyle: "fence",
      spawn: { col: 15, row: 17 },
      portals: [],
      objects: [
        object("obj_tree", 1.4, 1, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60 }),
        object("obj_tree", 6.6, 1, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60 }),
        object("obj_tree", 27, 1, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60, action: "extraEcologia", label: "Observar a árvore", interactionRadius: 18 }),
        object("obj_tree", 7, 6, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60 }),
        object("obj_tree", 19, 9, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60 }),
        object("obj_tree", 6, 17, 2, 3, { solid: true, collision: [0.18, 0.48, 0.64, 0.45], visualWidth: 60 }),
        object("obj_bush", 11, 2, 1, 1, { solid: true }),
        object("obj_bush", 16, 3, 1, 1, { solid: true }),
        object("obj_bush", 10, 12, 1, 1, { solid: true }),
        object("obj_bush", 23, 12, 1, 1, { solid: true }),
        object("obj_flower", 16, 2, 1, 1, { depthOffset: -99 }),
        object("obj_flower", 16, 12, 1, 1, { depthOffset: -99 }),

        object("obj_seat_laysla", 6, 10, 1, 1, {
          solid: true, collision: [0.52, 0.47, 0.2, 0.2], visualWidth: 45
        }),
        object("obj_bench_zoo1", 7.2, 10.1, 1, 1, {
          solid: true, collision: [0.04, 0.50, 0.92, 0.43],
          action: "mixtures", label: "Estudar as misturas com as amigas",
          interactionRadius: 18, depthOffset: 1, visualWidth: 40
        }),
        object("obj_seat_duda", 8.3, 10, 1, 1, {
          solid: true, collision: [0.1, 0.5, 0.2, 0.18], visualWidth: 45
        }),
        object("obj_seat_horizontal", 7.2, 10.5, 1, 1, {
          solid: true, collision: [0.22, 0.3, 0.66, 0.28], visualWidth: 45
        }),
        object("obj_seat_horizontal", 7.2, 9, 1, 1, {
          solid: true, collision: [0.04, 0.65, 0.5, 0.41], visualWidth: 45
        }),

        // Mesa superior: Carl e Ellie — Referência a Up.
        object("obj_seat_ellie", 18.7, 2, 1, 1, {
          solid: true, collision: [0.52, 0.47, 0.2, 0.2], visualWidth: 45
        }),
        object("obj_bench_zoo2", 20, 2, 1, 1, {
          solid: true, collision: [0.04, 0.50, 0.92, 0.43],
          action: "easterEgg2", label: "Ouvir a história do casal aventureiro",
          interactionRadius: 18, depthOffset: 1, visualWidth: 40
        }),
        object("obj_seat_carl", 21.3, 2, 1, 1, {
          solid: true, collision: [0.1, 0.5, 0.2, 0.18], visualWidth: 45
        }),
        object("obj_seat_horizontal", 20, 2.4, 1, 1, {
          solid: true, collision: [0.22, 0.3, 0.66, 0.28], visualWidth: 45
        }),
        object("obj_seat_horizontal", 20, 0.9, 1, 1, {
          solid: true, collision: [0.04, 0.65, 0.5, 0.41], visualWidth: 45
        }),

        // Mesa inferior: hora do chá do Chapeleiro — Referência a Alice no País das Maravilhas.
        object("obj_seat_madHatter", 18.8, 11.8, 1, 1, {
          solid: true, collision: [0.52, 0.47, 0.2, 0.2],
          visualWidth: 45, action: "easterEgg1",
          label: "Conversar com o convidado de cartola", interactionRadius: 18,
          depthOffset: 1
        }),
        object("obj_bench_zoo3", 20, 12, 1, 1, {
          solid: true, collision: [0.12, 0.50, 0.92, 0.56],
          action: "easterEgg1", label: "Investigar a mesa do chá",
          interactionRadius: 18, depthOffset: 1, visualWidth: 40
        }),
        object("obj_seat_left", 21.1, 11.8, 1, 1, {
          solid: true, collision: [-0.4, 0.68, 0.66, 0.25], visualWidth: 45
        }),
        object("obj_seat_horizontal", 20, 12.4, 1, 1, {
          solid: true, collision: [0.22, 0.3, 0.66, 0.28], visualWidth: 45
        }),
        object("obj_seat_horizontal", 20, 10.9, 1, 1, {
          solid: true, collision: [0.04, 0.65, 0.5, 0.41], visualWidth: 45
        }),

        object("obj_cat1", 16, 3, 1, 1, {
          solid: true, collision: [0.12, 0.50, 0.92, 0.56],
          action: "garfield", label: "Acariciar gato",
          interactionRadius: 18, depthOffset: 2,
        }),
        object("obj_cat2", 14, 3, 1, 1, {
          solid: true, collision: [0.12, 0.5, 0.92, 0.56],
          action: "cat2", label: "Acariciar gato",
          interactionRadius: 18, depthOffset: 1,
        }),
        object("obj_cat3", 12, 3, 1, 1, {
          solid: true, collision: [0.12, 0.50, 0.92, 0.56],
          action: "cat3", label: "Acariciar gato",
          interactionRadius: 18, depthOffset: 1,
        }),


        object("obj_sign_animals", 2.7, 3, 3, 2, { depthOffset: 2, visualWidth: 40 }),
        object("obj_zoo_gate", 4, 0, 4, 3, {
          solid: true, collision: [0.04, 0.65, 0.92, 0.3],
          action: "animalsEntrance", label: "Entrada da área dos animais",
          interactionRadius: 130, depthOffset: 4, visualWidth: 50
        })
      ]
    }
  };

  const MINIGAMES = {
    sandwiches: {
      title: "Preparação dos sanduíches",
      description: "Monte os sanduíches para o piquenique."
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
      this.dialogueVisible = false;
      this.dialogueOverlay = null;
      this.dialogueText = null;
      this.dialoguePortrait = null;
      this.dialogueSequence = null;
      this.dialogueIndex = 0;
      this.dialogueOnComplete = null;
      this.preMixturesDialogueSeen = false;
      this.friendsWalking = false;
      this.friendsAtGate = false;
      this.friendSprites = new Map();
      this.npcCameraFocus = null;
      this.scenarioViews = new Map();
      this.objectInstances = [];
      this.lastHudText = "";
      this.noticeMessage = "";
      this.portalLockCooldown = 0;
    }

    preload() {
      for (const [key, path] of Object.entries(TILE_ASSETS)) this.load.image(key, path);
      for (const [key, path] of Object.entries(OBJECT_ASSETS)) this.load.image(key, path);

      // Sequências completas de 4 quadros para Duda e Laysla.
      for (const name of FRIENDS) {
        for (const direction of CHARACTER_SPRITES.directions) {
          for (let frame = 0; frame < CHARACTER_SPRITES.frameCount; frame += 1) {
            this.load.image(`friend-${name}-${direction}-idle-${frame}`,
              getFriendSpriteFile(name, direction, "idle", frame));
            if (frame > 0) {
              this.load.image(`friend-${name}-${direction}-walk-${frame}`,
                getFriendSpriteFile(name, direction, "walk", frame));
            }
          }
        }
      }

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
      // O Phaser não deve pintar um fundo azul retangular ao redor do mapa.
      this.cameras.main.setBackgroundColor("rgba(0, 0, 0, 0)");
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

      // Animações das amigas com 4 quadros: quadro 0 parado + passos 1, 2 e 3.
      for (const name of FRIENDS) {
        for (const direction of CHARACTER_SPRITES.directions) {
          const idleKey = `friend-${name}-${direction}-idle`;
          const walkKey = `friend-${name}-${direction}-walk`;
          const idleFrames = Array.from({ length: 4 }, (_, i) => ({
            key: `friend-${name}-${direction}-idle-${i}`
          })).filter((frame) => this.textures.exists(frame.key));
          if (idleFrames.length) {
            this.anims.create({
              key: idleKey, frames: idleFrames,
              frameRate: PLAYER_ANIMATION.idleFrameRate, repeat: -1
            });
          }
          const walkFrames = [
            { key: `friend-${name}-${direction}-idle-0` },
            ...[1, 2, 3].map((i) => ({ key: `friend-${name}-${direction}-walk-${i}` }))
          ].filter((frame) => this.textures.exists(frame.key));
          if (walkFrames.length > 1) {
            this.anims.create({
              key: walkKey, frames: walkFrames,
              frameRate: PLAYER_ANIMATION.movementFrameRate, repeat: -1
            });
          }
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
      this.dialogueOverlay = document.querySelector("#dialogoOverlay");
      this.dialogueText = document.querySelector("#dialogoTexto");
      this.dialoguePortrait = document.querySelector("#dialogoRetrato");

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
        document.body.classList.remove("dialogo-aberto");
        if (window.ZooMainScene === this) window.ZooMainScene = null;
      });

      window.ZooMainScene = this;
      this.loadScenario(this.currentMapId, initial.spawn);
      const loading = document.querySelector("#loadingOverlay");
      if (loading) loading.hidden = true;
      this.showNotice("Sofia: Hoje vai ser um dia especial no zoológico! Preciso ir logo para a cozinha preparar os sanduíches.", 5200);
    }

    update(_time, delta) {
      if (window.SofiaTransitions.busy) return;
      if (this.dialogueOpen) {
        if (this.dialogueVisible && Phaser.Input.Keyboard.JustDown(this.keys.interact)) {
          this.closeDialogue();
        }
        return;
      }
      if (this.minigameOpen || this.transitioning || window.SofiaTransitions.busy) return;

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
        // Mesmo sem alvo, Sofia executa a animação, mas não abre diálogo.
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
              const pending = [];
              if (!this.progress.sandwiches) pending.push("preparar os sanduíches");
              if (!this.progress.puzzle) pending.push("montar meu quebra-cabeça");
              if (!this.progress.look) pending.push("trocar de roupa");
              if (!this.progress.phone) pending.push("falar com as meninas pelo telefone");
              this.showNotice(`Sofia: Opa, antes de sair ainda preciso ${pending.join(", ").replace(/, ([^,]+)$/, " e $1")}!`);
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
        const frames = map.pathFrames || ["tile_concrete"];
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

      // Os ponteiros ativos pertencem aos controles HTML, não ao mapa.
      // Mantê-los até pointerup/pointercancel evita parar ao atravessar portas.
      this.currentMapId = mapId;
      document.body.dataset.scenario = mapId;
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
      // Não limpar as direções ainda pressionadas na troca de sala.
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
      const centerX = this.npcCameraFocus?.x ?? (this.playerState.x + this.playerState.width / 2);
      const centerY = this.npcCameraFocus?.y ?? (this.playerState.y + this.playerState.height / 2);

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
      let bestOptional = null;

      for (const item of this.objectInstances) {
        if (item.mapId !== this.currentMapId || !item.definition.action) continue;
        // O portão do último minigame conserva exatamente o alcance original.
        const isFinalMinigame = item.definition.action === "animalsEntrance";
        let distance;
        let radius;
        if (isFinalMinigame) {
          distance = Math.hypot(px - item.x, py - item.y);
          radius = item.definition.interactionRadius || Math.max(item.width, item.height) / 2 + TILE_SIZE;
        } else {
          // Medir a distância entre a área de Sofia e a colisão real do objeto,
          // em vez de usar o ponto de origem do sprite (na base da imagem).
          const box = item.collider || {
            x: item.x - item.width / 2,
            y: item.y - item.height,
            width: item.width,
            height: item.height
          };
          const player = this.playerState;
          const dx = Math.max(box.x - (player.x + player.width), player.x - (box.x + box.width), 0);
          const dy = Math.max(box.y - (player.y + player.height), player.y - (box.y + box.height), 0);
          distance = Math.hypot(dx, dy);
          radius = item.definition.interactionRadius ?? 18;
          // Tolerância extra em unidades lógicas do mapa, somente no modo mobile.
          if (mode === "mobile") {
            if (item.definition.action === "sandwiches") radius = Math.max(radius, 28);
            if (item.definition.action === "mixtures") radius = Math.max(radius, 48);
          }
        }
        if (item.definition.action.startsWith("extra")) {
          if (mode === "mobile") radius = Math.max(radius, 28);
          if (distance <= radius && (!bestOptional || distance < bestOptional.distance)) {
            bestOptional = { type: "object", action: item.definition.action, label: item.definition.label, distance };
          }
          continue;
        }
        if (distance <= radius && distance < bestDistance) {
          best = { type: "object", action: item.definition.action, label: item.definition.label, distance };
          bestDistance = distance;
        }
      }
      return best || bestOptional;
    }

    updateInteractionPrompt() {
      const map = MAPS[this.currentMapId];
      const target = this.getNearbyTarget();
      let text = mode === "mobile"
        ? `${map.title}  ·  Setas: mover  ·  E: interagir`
        : `${map.title}  ·  WASD/SETAS mover  ·  E interagir`;
      if (target) text = `E  ·  ${target.label}`;
      this.setHudText(text);
    }

    setHudText(text) {
      if (text === this.lastHudText || !this.hud) return;
      this.hud.setText(text);
      this.lastHudText = text;
    }

    // Easter eggs utilizam a caixa de diálogo existente, com falas em sequência.
    // A tecla E (ou o botão E do celular) avança uma fala por vez.
    showDialogueSequence(lines, onComplete = null) {
      if (!Array.isArray(lines) || lines.length === 0) return;
      this.dialogueOnComplete = onComplete;
      this.dialogueSequence = lines;
      this.dialogueIndex = 0;
      this.showDialogueStep();
    }

    // Retratos exclusivos dos diálogos. Ajuste os nomes aqui se necessário.
    setDialoguePortrait(speaker = "Sofia", portrait = "") {
      if (!this.dialoguePortrait) return;
      const sofiaPortrait = this.progress.look ? "sofia" : "sofia-pijama";
      const names = {
        Sofia: sofiaPortrait, Duda: "duda", Laysla: "laysla",
        Chapeleiro: "chapeleiro", Ellie: "ellie", Carl: "carl"
      };
      const cats = { obj_cat1: "cat1", obj_cat2: "cat2", obj_cat3: "cat3" };
      const name = cats[portrait] || names[speaker] || sofiaPortrait;
      const img = this.dialoguePortrait;
      img.alt = speaker;
      img.style.visibility = "visible";
      img.onerror = () => { img.style.visibility = "hidden"; };
      img.src = `assets/sprites/dialogos/${name}.png`;
    }

    showDialogueStep() {
      const line = this.dialogueSequence?.[this.dialogueIndex];
      if (!line) return;
      this.dialogueOpen = true;
      this.dialogueVisible = true;
      this.releaseAllDirections();

      const speaker = line.speaker || "Sofia";
      if (this.dialogueText) {
        setDialogueText(`${speaker}: ${line.text}`);
        this.dialogueText.scrollTop = 0;
      }
      this.setDialoguePortrait(speaker, line.portrait);
      if (this.dialogueOverlay) {
        this.dialogueOverlay.hidden = false;
        this.dialogueOverlay.setAttribute("aria-hidden", "false");
      }
      document.body.classList.add("dialogo-aberto");
    }

    showNotice(message) {
      // Avisos convencionais são independentes de sequências de easter eggs.
      this.dialogueSequence = null;
      this.dialogueIndex = 0;
      this.dialogueOnComplete = null;
      this.noticeMessage = String(message);
      this.dialogueOpen = true;
      this.dialogueVisible = true;
      this.releaseAllDirections();

      if (this.dialogueText) {
        setDialogueText(this.noticeMessage);
        this.dialogueText.scrollTop = 0;
      }

      this.setDialoguePortrait("Sofia");
      if (this.dialogueOverlay) {
        this.dialogueOverlay.hidden = false;
        this.dialogueOverlay.setAttribute("aria-hidden", "false");
      }

      document.body.classList.add("dialogo-aberto");
    }

    async closeDialogue() {
      if (!this.dialogueVisible) return;

      // Enquanto restarem falas, E avança sem liberar a movimentação.
      if (this.dialogueSequence && this.dialogueIndex + 1 < this.dialogueSequence.length) {
        this.dialogueIndex += 1;
        this.showDialogueStep();
        return;
      }
      const onComplete = this.dialogueOnComplete;
      this.dialogueOnComplete = null;
      this.dialogueSequence = null;
      this.dialogueIndex = 0;
      this.dialogueVisible = false;
      if (this.dialogueOverlay) {
        const panel = this.dialogueOverlay.querySelector(".dialogo-painel");
        if (panel) { await window.SofiaTransitions.fade(panel, 1, 0, 350); panel.style.opacity = ""; }
        this.dialogueOverlay.hidden = true;
        this.dialogueOverlay.setAttribute("aria-hidden", "true");
      }
      this.dialogueOpen = false;
      document.body.classList.remove("dialogo-aberto");
      this.releaseAllDirections();
      if (typeof onComplete === "function") onComplete();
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
        { key: "animals", text: "Encontre Duda e Laysla no portão da área dos animais" }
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
      if (this.dialogueOpen) {
        if (this.dialogueVisible) this.closeDialogue();
        return;
      }
      if (this.minigameOpen || this.transitioning || window.SofiaTransitions.busy) return;
      const target = this.getNearbyTarget();
      if (!target) return;

      switch (target.action) {
        case "sandwiches":
          if (this.progress.sandwiches) { this.showNotice("Sofia: Os sanduíches já estão prontos! Acho que as meninas vão adorar."); break; }
          this.progress.sandwiches = true;
          // Troca apenas a textura da bancada, preservando posição e colisão.
          const station = this.objectInstances.find(item =>
            item.mapId === "kitchen" && item.definition.sprite === "obj_sandwich_station"
          );
          if (station && this.textures.exists("obj_sandwich_station2")) {
            const width = station.sprite.displayWidth;
            const height = station.sprite.displayHeight;
            station.sprite.setTexture("obj_sandwich_station2");
            station.sprite.setDisplaySize(width, height);
          }
          this.showNotice("Sofia: Prontinho! Sanduíches preparados. Agora posso continuar lendo meu livro na sala.", 4200);
          break;
        case "puzzle":
          if (!this.progress.sandwiches) { this.showNotice("Sofia: Ai, quase esqueci dos sanduíches! Melhor passar na cozinha antes de montar meu quebra-cabeça."); break; }
          if (this.progress.puzzle) { this.showNotice("Sofia: Adorei montar esse cometa! Agora preciso ir ao quarto trocar de roupa."); break; }
          this.openMinigame(target.action);
          break;
        case "look":
          if (!this.progress.puzzle) { this.showNotice("Sofia: Ainda tenho um tempinho antes de sair. Vou terminar aquele quebra-cabeça na sala!"); break; }
          if (this.progress.look) { this.showNotice("Sofia: Esse é meu look preferido! Agora sim estou pronta para o zoológico."); break; }
          this.openMinigame(target.action);
          break;
        case "phone":
          if (!this.progress.puzzle || !this.progress.look) { this.showNotice(!this.progress.puzzle ? "Sofia: As meninas ainda não ligaram. Vou aproveitar pra montar meu quebra-cabeça na sala!" : "Sofia: As meninas ainda não ligaram. Acho que dá tempo de escolher minha roupa!"); break; }
          if (this.progress.phone) { this.showNotice("Sofia: Até já, meninas! Estou indo encontrar vocês."); break; }
          this.progress.phone = true;
          // Ao pegar o celular, troca somente a textura da mesa do quarto.
          const desk = this.objectInstances.find(item =>
            item.mapId === "bedroom" && item.definition.sprite === "obj_desk"
          );
          if (desk && this.textures.exists("obj_desk2")) {
            const width = desk.sprite.displayWidth;
            const height = desk.sprite.displayHeight;
            desk.sprite.setTexture("obj_desk2");
            desk.sprite.setDisplaySize(width, height);
          }
          this.showDialogueSequence([
            { speaker: "Duda", text: "Sofia, onde você tá? Eu e a Laysla já chegamos no zoológico!" },
            { speaker: "Sofia", text: "Ah... Desculpa a demora! Meu pai pediu pra eu passar no mercadinho antes de ir." },
            { speaker: "Duda", text: "Ah, tá! Quer que a gente vá te encontrar?" },
            { speaker: "Sofia", text: "Não precisa! Já tô indo!" },
            { speaker: "Duda", text: "Tá bom! Estamos te esperando na mesa do piquenique." },
            { speaker: "Sofia", text: "Combinado! Até já!" },
            { speaker: "Sofia", text: "Ai, que vergonha... Como consegui perder tanto a noção do tempo? Melhor eu me apressar!" }
          ]);
          break;
        case "mixtures":
          if (this.progress.mixtures) {
            this.showNotice("Sofia: Foi tão legal aprender com as meninas! Vou encontrar as duas perto do portão dos animais.");
            break;
          }
          this.playPreMixturesCutscene();
          break;
        // Descobertas opcionais: não alteram missões, progresso nem desbloqueios.
        case "extraComputacao":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Um livro sobre Ada Lovelace! Ela descreveu um algoritmo para uma máquina de calcular que ainda nem tinha sido construída." },
            { speaker: "Sofia", text: "Que incrível! Programar também é imaginar soluções. Posso criar jogos, aplicativos e ferramentas que ajudem outras pessoas!" }
          ]);
          break;
        case "extraAstronomia":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Esse pôster me lembrou de Katherine Johnson. Ela calculou trajetórias de missões espaciais usando matemática!" },
            { speaker: "Sofia", text: "Já pensou em ajudar uma nave a chegar ao espaço? A matemática pode me levar muito longe!" }
          ]);
          break;
        case "extraEngenharia":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Como será que essa mesa consegue sustentar tanto peso? O formato e os materiais fazem diferença." },
            { speaker: "Sofia", text: "Engenheiras usam ciência e criatividade para projetar estruturas, máquinas e soluções. Eu adoraria inventar alguma coisa!" }
          ]);
          break;
        case "extraEcologia":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Essa árvore abriga tantos seres vivos! Até os insetos têm um papel importante nesse ambiente." },
            { speaker: "Sofia", text: "A cientista brasileira Bertha Lutz estudou anfíbios. Que tal observar a natureza e descobrir novas perguntas sobre ela?" },
            { speaker: "Sofia", text: "Estudar biologia também pode ajudar a proteger os animais e seus habitats." }
          ]);
          break;
        case "easterEgg1":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Uma mesa de chá no meio do zoológico? Que piquenique curioso!" },
            { speaker: "Chapeleiro", portrait: "obj_seat_madHatter", text: "Curioso? Ora, aqui qualquer hora é uma excelente hora para o chá!" },
            { speaker: "Sofia", text: "E se eu tiver chegado atrasada?" },
            { speaker: "Chapeleiro", portrait: "obj_seat_madHatter", text: "Atrasada para quê? O melhor das festas é quando alguém novo aparece!" },
            { speaker: "Sofia", text: "Acho que encontrei um cantinho do País das Maravilhas..." }
          ]);
          break;
        case "easterEgg2":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Que caderno cheio de mapas! Vocês estão planejando uma aventura?" },
            { speaker: "Ellie", portrait: "obj_seat_ellie", text: "Ainda sonho em conhecer as cachoeiras mais incríveis do mundo!" },
            { speaker: "Carl", portrait: "obj_seat_carl", text: "Desde que a nossa casa não precise sair voando outra vez..." },
            { speaker: "Sofia", text: "Uma casa voadora? Só se vocês tiverem muitos balões!" },
            { speaker: "Ellie", portrait: "obj_seat_ellie", text: "Com imaginação e boa companhia, toda aventura pode começar aqui mesmo." }
          ]);
          break;
        case "garfield":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Que gatinho fofo!" },
            { speaker: "Gato", portrait: "obj_cat1", text: "Entrosa não, tô só esperando aquele casal dar mole com a lasanha pra eu pegar." },
            { speaker: "Sofia", text: "Oxi!" },
          ]);
          break;
        case "cat2":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Que gatinho fofo!" },
            { speaker: "Gato", portrait: "obj_cat2", text: "Miau." },
          ]);
          break;
        case "cat3":
          this.showDialogueSequence([
            { speaker: "Sofia", text: "Que gatinho fofo!" },
            { speaker: "Gato", portrait: "obj_cat3", text: "Miau." },
          ]);
          break;
        case "animalsEntrance":
          if (!this.progress.mixtures) {
            this.showNotice("Sofia: Estou doida pra ver os animais, mas primeiro quero aproveitar o piquenique com as meninas!");
            break;
          }
          if (this.progress.animals) {
            this.showNotice("Sofia: Hoje o dia foi muito legal!");
            break;
          }
          if (!this.friendsAtGate) {
            break;
          }
          this.openMinigame("animals");
          break;
        default:
          this.showNotice("Sofia: Hmm... Acho que não preciso mexer nisso agora.");
      }
    }

    // Ponto de Pausa 2: diálogo com as amigas -> segunda animação -> misturas.
    playPreMixturesCutscene() {
      if (!this.preMixturesDialogueSeen) {
        this.preMixturesDialogueSeen = true;
        this.showDialogueSequence([
          { speaker: "Sofia", text: "Meninas! Finalmente encontrei vocês. Trouxe os sanduíches!" },
          { speaker: "Laysla", portrait: "laysla", text: "Ainda bem! Estávamos esperando por você para começar o piquenique." },
          { speaker: "Duda", portrait: "duda", text: "E já que estamos com tanta comida, que tal descobrir quais são misturas homogêneas e heterogêneas?" },
          { speaker: "Sofia", text: "Boa ideia! Vamos observar tudo com atenção." }
        ], () => this.playFriendsVideo());
        return;
      }
      this.playFriendsVideo();
    }

    playFriendsVideo() {
      this.dialogueOpen = true;
      this.dialogueVisible = false;
      document.body.classList.remove("dialogo-aberto");
      this.releaseAllDirections();

      playInlineCutscene(getElement("#friendsVideo"), () => {
        this.dialogueOpen = false;
        this.openMinigame("mixtures");
      });
    }

    openMinigame(minigameId) {
      const data = MINIGAMES[minigameId];
      if (!data) {
        this.showNotice("Sofia: Parece que não dá pra fazer isso agora. Vou tentar outra coisa.");
        return;
      }
      this.minigameOpen = true;
      this.releaseAllDirections();
      document.body.classList.add("em-minigame");
      const custom = (window.MINIGAME_SCENES || []).find((m) => m.id === minigameId);
      this.scene.launch(custom ? custom.key : "MiniGameScene", { minigameId, ...data });
      // O cenário pausado permanece atrás do popup, sem saltos de fundo.
      this.scene.pause();
    }

    onMinigameClosed(minigameId, completed = true) {
      this.minigameOpen = false;
      document.body.classList.remove("em-minigame");
      // Volta a desenhar o cenário principal quando o minigame é fechado,
      // inclusive se o jogador sair sem concluí-lo.
      this.scene.setVisible(true);
      if (!completed) return;
      if (minigameId === "puzzle") {
        this.progress.puzzle = true;
        this.showNotice("Sofia: Consegui montar o cometa! Que história incrível a da Caroline Herschel! Agora vou pro quarto escolher minha roupa.", 4200);
      } else if (minigameId === "look") {
        this.progress.look = true;
        this.refreshPlayerAppearance();
        this.showNotice("Sofia: Prontinha! Opa, será que são as meninas ligando? Vou pegar meu celular na mesinha ao lado da cama.", 4200);
      } else if (minigameId === "mixtures") {
        this.progress.mixtures = true;
        this.showDialogueSequence([
          { speaker: "Duda", portrait: "obj_seat_duda", text: "A gente já aprendeu sobre misturas. Mas eu tive outra ideia!" },
          { speaker: "Sofia", text: "Qual?" },
          { speaker: "Duda", portrait: "obj_seat_duda", text: "Que tal aprender biologia na prática? Podemos ir perto das jaulas e observar os animais!" },
          { speaker: "Laysla", portrait: "obj_seat_laysla", text: "Adorei! Vamos até o portão e esperamos a Sofia lá." },
          { speaker: "Sofia", text: "Combinado! Vou encontrar vocês na entrada." }
        ], () => this.startFriendsWalkToGate());
      } else if (minigameId === "animals") {
        this.progress.animals = true;
        this.playFinalAnimationAndCredits();
      }
    }

    // Após o diálogo de Duda, as amigas saem do banco e seguem o circuito
    // do parque até a entrada dos animais; Sofia permanece no mapa.
    startFriendsWalkToGate() {
      if (this.friendsWalking || this.friendsAtGate || this.currentMapId !== "zoo") return;
      this.friendsWalking = true;
      this.transitioning = true;
      this.releaseAllDirections();
      const specs = [
        {
          name: "duda", seat: "obj_seat_duda", col: 8.3, row: 10,
          waypoints: [[9.1, 12.5], [5.1, 12.5], [5.1, 4.2], [6.4, 3.9]]
        },
        {
          name: "laysla", seat: "obj_seat_laysla", col: 6, row: 10,
          waypoints: [[6.2, 12.1], [4.25, 12.1], [4.25, 4.1], [5.5, 3.8]]
        }
      ];
      let finished = 0;
      for (const spec of specs) {
        const seatInstance = this.objectInstances.find((item) =>
          item.mapId === "zoo" && item.definition.sprite === spec.seat);
        if (seatInstance) {
          seatInstance.sprite.setTexture("obj_seat_left");
          seatInstance.sprite.setFlipX(spec.name === "laysla");
          seatInstance.sprite.setDisplaySize(45, 45 * seatInstance.sprite.height / seatInstance.sprite.width);
          seatInstance.sprite.setVisible(true);
          // O banco vazio permanece sólido; a personagem é um sprite separado.
        }
        const x = (spec.col + 0.5) * TILE_SIZE;
        const y = (spec.row + 1) * TILE_SIZE;
        const idleFrame = `friend-${spec.name}-down-idle-0`;
        const fallbackKey = spec.seat;
        const textureKey = this.textures.exists(idleFrame) ? idleFrame :
          (this.getFriendFallbackTexture(spec.name, "down", true) || fallbackKey);
        const sprite = this.add.sprite(x, y, textureKey)
          .setOrigin(0.5, 1).setDisplaySize(38, 44).setDepth(y + 2);
        this.friendSprites.set(spec.name, sprite);
        const points = spec.waypoints.map(([col, row]) => ({
          x: col * TILE_SIZE, y: row * TILE_SIZE
        }));
        let segment = 0;
        const next = () => {
          if (segment >= points.length) {
            this.setFriendAnimation(spec.name, "down", false);
            // Pequena colisão junto aos pés: Sofia não atravessa as amigas
            // enquanto elas aguardam perto da entrada.
            this.objectInstances.push({
              mapId: "zoo", definition: { sprite: `friend-${spec.name}`, action: null },
              sprite, collider: { x: sprite.x - 7, y: sprite.y - 10, width: 14, height: 10 }
            });
            finished += 1;
            if (finished === specs.length) {
              this.friendsWalking = false;
              this.friendsAtGate = true;
              this.npcCameraFocus = null;
              this.transitioning = false;
              this.updateCamera();
              this.releaseAllDirections();
              // As personagens ficam visíveis e imóveis junto ao portão.
            }
            return;
          }
          const point = points[segment++];
          const dx = point.x - sprite.x;
          const dy = point.y - sprite.y;
          const direction = Math.abs(dx) > Math.abs(dy)
            ? "right" : (dy < 0 ? "up" : "down");
          sprite.setFlipX(direction === "right" && dx < 0);
          this.setFriendAnimation(spec.name, direction, true);
          const distance = Math.hypot(dx, dy);
          this.tweens.add({
            targets: sprite, x: point.x, y: point.y,
            duration: Math.max(200, distance / PLAYER_SPEED * 1000),
            ease: "Linear",
            onUpdate: () => {
              sprite.setDepth(sprite.y + 2);
              // Segue as amigas sem mover Sofia enquanto a cena acontece.
              const group = [...this.friendSprites.values()];
              this.npcCameraFocus = {
                x: group.reduce((sum, friend) => sum + friend.x, 0) / group.length,
                y: group.reduce((sum, friend) => sum + friend.y, 0) / group.length
              };
              this.updateCamera();
            },
            onComplete: next
          });
        };
        next();
      }
    }

    getFriendFallbackTexture(name, direction, walking) {
      const dirs = [direction, ...CHARACTER_SPRITES.directions.filter(d => d !== direction)];
      for (const dir of dirs) {
        const states = walking ? ["walk", "idle"] : ["idle", "walk"];
        for (const state of states) {
          for (let i = state === "walk" ? 1 : 0; i < 4; i++) {
            const key = `friend-${name}-${dir}-${state}-${i}`;
            if (this.textures.exists(key)) return key;
          }
        }
      }
      return null;
    }

    setFriendAnimation(name, direction, walking) {
      const sprite = this.friendSprites.get(name);
      if (!sprite) return;
      const state = walking ? "walk" : "idle";
      const key = `friend-${name}-${direction}-${state}`;
      if (this.anims.exists(key)) {
        sprite.play(key, true);
      } else {
        const alternative = CHARACTER_SPRITES.directions.map(dir => `friend-${name}-${dir}-${state}`).find(k => this.anims.exists(k));
        if (alternative) sprite.play(alternative, true);
        else {
          sprite.anims.stop();
          const fallback = this.getFriendFallbackTexture(name, direction, walking);
          if (fallback) sprite.setTexture(fallback);
        }
      }
    }

    transitionToZoo(portal) {
      if (this.transitioning) return;
      this.transitioning = true;
      this.progress.zoo = true;
      // A transição pausa a atualização, mas não apaga os toques ativos.
      window.SofiaTransitions.zoo(() => this.loadScenario(portal.to, portal.spawn)).finally(() => {
        this.transitioning = false;
        this.showNotice("Sofia: Cheguei! Onde será que as meninas estão? Vou procurar a mesa do nosso piquenique.", 4200);
      });
    }

    // Ponto de Pausa 3: Vídeo final seguido pelos créditos nomeados como Credits
    playFinalAnimationAndCredits() {
      this.dialogueOpen = true;
      this.dialogueVisible = false;
      document.body.classList.remove("dialogo-aberto");
      this.releaseAllDirections();

      playInlineCutscene(getElement("#finalVideo"), () => this.playCredits());
    }

    playCredits() {
      showCreditsScreen(false);
    }

    releaseAllDirections() {
      releaseMobileDirections();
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
        fontSize: "18px",
        color: "#FFFFFF",
        align: "center",
        wordWrap: { width: VIEW_WIDTH - 70 }
      }).setOrigin(0.5);

      this.add.text(VIEW_WIDTH / 2, 165, `${description}\n\n`, {
        fontFamily: '"DM Sans", sans-serif',
        fontSize: "13px",
        color: "#FFFFFF",
        align: "center",
        lineSpacing: 4,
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
      if (this.closing || window.SofiaTransitions.busy) return;
      this.closing = true;
      this.input.enabled = false;
      window.SofiaTransitions.minigame(this, () => {
        this.game.events.emit("minigame:closed", this.dataForMinigame.minigameId);
        this.scene.stop();
        this.scene.resume("MainScene");
      });
    }
  }

  window.SofiaMiniUI.install(MiniGameScene);

  // ============================================================
  // 6. CONTROLES HTML: TELA INICIAL, MODO MOBILE E ORIENTAÇÃO
  // ============================================================
  let mode = navigator.maxTouchPoints > 0 ? "mobile" : "pc";
  let gameStarted = false;
  let orientationLockRequested = false;

  const getElement = (selector) => document.querySelector(selector);
  // Mede a linha na fonte e na largura efetivamente disponíveis.
  const dialogueMeasure = document.createElement("canvas").getContext("2d");
  function wrapDialogue(value, element) {
    const style = getComputedStyle(element);
    const width = element.clientWidth - parseFloat(style.paddingLeft || 0)
      - parseFloat(style.paddingRight || 0) - 3;
    if (width <= 0 || !dialogueMeasure) return String(value);
    dialogueMeasure.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return String(value).split(/\r?\n/).map(paragraph => {
      const words = paragraph.trim().split(/\s+/).filter(Boolean);
      const rows = [];
      let row = [];
      for (const word of words) {
        const next = [...row, word];
        if (row.length && (next.length > 9 || dialogueMeasure.measureText(next.join(" ")).width > width)) {
          rows.push(row.join(" "));
          row = [word];
        } else row = next;
      }
      if (row.length) rows.push(row.join(" "));
      return rows.join("\n");
    }).join("\n");
  }
  const dialogueElement = getElement("#dialogoTexto");
  let rawDialogue = "";
  function reflowDialogue() {
    if (!dialogueElement || !dialogueElement.clientWidth) return;
    const text = wrapDialogue(rawDialogue, dialogueElement);
    if (dialogueElement.textContent !== text) dialogueElement.textContent = text;
  }
  function setDialogueText(value) {
    rawDialogue = String(value).replace(/(?<!\n)\r?\n(?!\n)/g, " ");
    dialogueElement.textContent = rawDialogue;
    requestAnimationFrame(reflowDialogue);
  }
  if (dialogueElement && window.ResizeObserver) {
    const observer = new ResizeObserver(reflowDialogue);
    observer.observe(dialogueElement);
  }
  window.addEventListener("resize", reflowDialogue);
  document.fonts?.ready.then(reflowDialogue);
  let menuPaused = false;
  getElement("#voltarMenu").addEventListener("click", () => {
    const scene = window.ZooMainScene;
    if (!scene || menuPaused || scene.transitioning || scene.minigameOpen || scene.interactionAnimating || window.SofiaTransitions.busy) return;
    menuPaused = true;
    releaseMobileDirections(); heldDirections.clear();
    scene.input.keyboard?.resetKeys?.();
    scene.scene.pause();
    const menu = getElement("#telaInicial");
    window.SofiaTransitions.star(() => {
      getElement("#container-jogo").classList.add("aguardando-inicio");
      menu.style.display = ""; menu.inert = false;
      menu.querySelectorAll("button").forEach(b => b.disabled = false);
      getElement("#botaoIniciar").textContent = "CONTINUAR ▶";
    });
  });

  // Vídeos dentro da página, inclusive no Safari do iPhone.
  function playInlineCutscene(video, onComplete) {
    if (!video) { onComplete(); return; }
    let finished = false;
    const backdrop = document.createElement("div");
    backdrop.className = "sofia-video-backdrop";
    document.body.append(backdrop);
    window.SofiaTransitions.lock();
    let fadeIn = Promise.resolve();
    let started = false;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "sofia-video-retry";
    retry.textContent = "TOQUE PARA CONTINUAR ▶";
    retry.hidden = true;
    document.body.append(retry);
    const beginFade = () => {
      if (started || finished) return;
      started = true; retry.hidden = true;
      fadeIn = window.SofiaTransitions.fade(video, 0, 1, 2200);
    };
    video.addEventListener("playing", beginFade);
    const finish = async () => {
      if (finished) return;
      finished = true;
      retry.remove();
      video.removeEventListener("playing", beginFade);
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", finish);
      await fadeIn;
      await window.SofiaTransitions.fade(video, Number(video.style.opacity || 1), 0, 2200);
      video.pause();
      video.style.display = "none";
      backdrop.remove();
      window.SofiaTransitions.unlock();
      onComplete();
    };
    video.controls = false;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.removeAttribute("controls");
    video.loop = false;
    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
    video.style.opacity = "0";
    video.style.display = "block";
    video.muted = false;
    try { video.currentTime = 0; } catch (_) { }
    // Safari pode exigir um novo gesto depois de uma transição ou diálogo.
    // Não descarta o áudio: oferece um botão real para autorizar a reprodução.
    const play = () => {
      if (finished) return;
      retry.hidden = true;
      try {
        Promise.resolve(video.play()).catch(() => {
          if (!finished) retry.hidden = false;
        });
      } catch (_) { if (!finished) retry.hidden = false; }
    };
    retry.addEventListener("click", play);
    play();
  }

  // O fundo do menu é uma imagem animada, sem elemento de mídia ou autoplay.
  const menuAnimation = getElement("#menuBackgroundAnimation");
  if (menuAnimation) {
    const menu = getElement("#telaInicial");
    const ready = () => menu.classList.add("imagem-menu-ativa");
    menuAnimation.addEventListener("load", ready);
    menuAnimation.addEventListener("error", () => menu.classList.remove("imagem-menu-ativa"));
    if (menuAnimation.complete && menuAnimation.naturalWidth) ready();
  }

  // Usada tanto pelo botão do menu quanto pelo final do jogo.
  function showCreditsScreen(fromMenu = true) {
    const overlay = getElement("#endingOverlay");
    if (!overlay || (fromMenu && window.SofiaTransitions.busy)) return;
    overlay.classList.remove("overlay-about", "overlay-menu-about");
    overlay.classList.toggle("overlay-menu-credits", fromMenu);
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="credits-container sofia-credits">
        <div class="credits-scroll">
          <header class="credits-header">
            <p class="credits-eyebrow"><span aria-hidden="true">✦</span> CRÉDITOS <span aria-hidden="true">✦</span></p>
            <h1>O CURIOSO MUNDO DE SOFIA</h1>
            <p class="credits-tagline">Uma aventura de amizade, ciência, observação e descobertas!</p>
            <p class="credits-subtitle">Construído entre diálogos, curiosidade e horas de experimentação.</p>
            <div class="credits-divider" aria-hidden="true"><span>✦</span></div>
          </header>

          <section class="credits-section">
            <h2>CRÉDITOS DE DESENVOLVIMENTO</h2>
            <div class="credits-grid">
              <div class="credits-role credits-role-wide">
                <span class="credits-role-icon" aria-hidden="true">✦</span>
                <h3>Direção Criativa &amp; Visão Artística</h3>
                <p class="credits-names"><span>Ana Júlia Freitas</span><span>Levi Vieira</span></p>
              </div>
              <div class="credits-role credits-art-detail">
                <span class="credits-role-icon" aria-hidden="true">✎</span>
                <h3>Ilustrações &amp; Sprites</h3>
                <p class="credits-names"><span>Ana Júlia Freitas</span></p>
              </div>
              <div class="credits-role">
                <span class="credits-role-icon" aria-hidden="true">✉</span>
                <h3>Roteiro, Narrativa &amp; Diálogos</h3>
                <p class="credits-names"><span>Samuel Ramos Costa</span></p>
              </div>
              <div class="credits-role">
                <span class="credits-role-icon" aria-hidden="true">♟</span>
                <h3>Design de Jogos &amp; Mecânicas</h3>
                <p class="credits-names"><span>Levi Vieira</span><span>Kauã Sousa</span><span>Bruno Soares</span></p>
              </div>
              <div class="credits-role">
                <span class="credits-role-icon" aria-hidden="true">⚙</span>
                <h3>Programação &amp; Sistemas</h3>
                <p class="credits-names"><span>Levi Vieira</span><span>Kauã Sousa</span><span>Bruno Soares</span></p>
              </div>
              <div class="credits-role credits-role-wide">
                <span class="credits-role-icon" aria-hidden="true">★</span>
                <h3>Curadoria de Ciência &amp; Descobertas</h3>
                <p class="credits-names"><span>Equipe de Desenvolvimento <em>KABLES</em></span></p>
              </div>
            </div>
          </section>

          <section class="credits-section">
            <h2>AGRADECIMENTOS ESPECIAIS</h2>
            <div class="credits-thanks-highlight">
              <h3>Inspirações das Amigas de Sofia</h3>
              <div class="credits-friend">
                <img src="assets/sprites/dialogos/duda.png" alt="" aria-hidden="true" />
                <p><strong>Maria Eduarda Guimarães de Almeida:</strong> pela presença, energia e inspiração que deram vida à amizade e ao espírito companheiro na história.</p>
              </div>
              <div class="credits-friend">
                <img src="assets/sprites/dialogos/laysla.png" alt="" aria-hidden="true" />
                <p><strong>Laysla Rodrigues Neves:</strong> pela criatividade, alegria e marca real que ajudaram a moldar a jornada compartilhada ao lado de Sofia.</p>
              </div>
            </div>
            <div class="credits-role credits-reference">
              <span class="credits-role-icon" aria-hidden="true">☾</span>
              <h3>Referências Históricas &amp; Científicas</h3>
              <p><strong>Caroline Herschel:</strong> astrônoma pioneira, cuja dedicação e olhar atento inspiraram o encanto por observar e compreender o céu.</p>
            </div>
            <div class="credits-role credits-player-support">
              <img src="assets/sprites/dialogos/sofia.png" alt="" aria-hidden="true" />
              <div>
                <h3>A Quem Jogou</h3>
                <p>A você, que caminhou ao lado de Sofia até aqui: nunca duvide do valor das suas perguntas, do seu ritmo ou da sua capacidade de aprender algo novo. Mesmo os passos pequenos importam muito, continue olhando o mundo com carinho e curiosidade, porque sempre há algo bonito esperando para ser descoberto por você.</p>
              </div>
            </div>
          </section>
          <section class="credits-section credits-closing">
            <div class="credits-divider" aria-hidden="true"><span>✦</span></div>
            <p>Com carinho, obrigado por fazer parte desta jornada.</p>
            <h1 class="credits-end-title">FIM</h1>
          </section>
        </div>
      </div>
      <button id="fecharCreditos" type="button">${fromMenu ? "X" : "VOLTAR AO MENU"}</button>
    `;
    const creditsScroll = overlay.querySelector(".credits-scroll");
    const endTitle = overlay.querySelector(".credits-end-title");

    let creditsFrame = null;

    function checkCreditsPosition() {
      if (overlay.hidden || !creditsScroll.isConnected) return;

      const endRect = endTitle.getBoundingClientRect();
      const endCenter = endRect.top + endRect.height / 2;
      const screenCenter = window.innerHeight / 2;

      if (endCenter <= screenCenter) {
        creditsScroll.style.animationPlayState = "paused";
        creditsFrame = null;
        return;
      }

      creditsFrame = requestAnimationFrame(checkCreditsPosition);
    }

    if (fromMenu) {
      const closeButton = overlay.querySelector("#fecharCreditos");
      closeButton.setAttribute("aria-label", "Fechar créditos");
      openMenuPanel(overlay, closeButton);
      closeButton.addEventListener("click", () => closeMenuPanel("#botaoCreditos"));
    } else {
      creditsFrame = requestAnimationFrame(checkCreditsPosition);
      const finalButton = overlay.querySelector("#fecharCreditos");
      finalButton.addEventListener("click", async () => {
        if (finalButton.disabled || window.SofiaTransitions.busy) return;
        finalButton.disabled = true;
        if (creditsFrame !== null) cancelAnimationFrame(creditsFrame);
        window.SofiaTransitions.lock();
        releaseMobileDirections();
        // Esconde o cenário ANTES de qualquer animação de saída.
        getElement("#container-jogo").classList.add("aguardando-inicio");
        const menu = getElement("#telaInicial");
        menu.style.display = "";
        menu.inert = true;
        getElement("#botaoIniciar").innerHTML = 'JOGAR <span aria-hidden="true">▶</span>';
        // Revela somente o menu; recarregar reinicia integralmente o progresso.
        await window.SofiaTransitions.fade(overlay, 1, 0, 650);
        window.location.reload();
      });
    }
  }

  function openMenuPanel(overlay, closeButton) {
    const menu = getElement("#telaInicial");
    menu.inert = true;
    menu.classList.add("menu-credits-open");
    overlay.style.clipPath = "inset(0 0 0 100%)";
    window.SofiaTransitions.comet(overlay).then(() => closeButton?.focus());
  }

  async function closeMenuPanel(focusSelector) {
    const overlay = getElement("#endingOverlay");
    if (!overlay || overlay.hidden || window.SofiaTransitions.busy) return;
    const menu = getElement("#telaInicial");
    menu.classList.remove("menu-credits-open");
    await window.SofiaTransitions.comet(overlay, true);
    overlay.hidden = true;
    overlay.innerHTML = "";
    overlay.style.clipPath = "";
    overlay.classList.remove("overlay-menu-credits", "overlay-menu-about");
    menu.inert = false;
    getElement(focusSelector)?.focus();
  }

  function showAboutOverlay() {
    const overlay = getElement("#endingOverlay");
    if (!overlay || window.SofiaTransitions.busy || !overlay.hidden) return;
    overlay.classList.remove("overlay-about");
    overlay.classList.add("overlay-menu-credits", "overlay-menu-about");
    overlay.hidden = false;
    overlay.innerHTML = `
      <section class="credits-container about-menu-content sofia-about" aria-label="Sobre o Projeto Lunetas">
          <div class="about-copy">
            <header class="about-hero">
              <img class="about-logo" src="assets/menu/lunetas.png" alt="Logo do Projeto Lunetas" />
              <div class="about-hero-text">
                <p class="about-eyebrow"><span aria-hidden="true">✦</span> SOBRE NÓS <span aria-hidden="true">✦</span></p>
                <h1>Projeto Lunetas</h1>
                <h2>Empoderamento de meninas nas áreas STEM</h2>
              </div>
            </header>

            <div class="about-badge">
              <span class="about-badge-tag">EXTENSÃO</span>
              <p>
                <strong>Projeto de Extensão da UFC – Profa. Gisele S. Lopes,
                em colaboração com o Projeto Lunetas (CNPq).</strong>
              </p>
            </div>

            <article class="about-block">
              <h3><span aria-hidden="true">✦</span> Nossa missão</h3>
              <p>
                Por meio de experiências educativas, criativas e acolhedoras,
                o projeto busca despertar a curiosidade científica, combater
                estereótipos de gênero e incentivar meninas a reconhecerem
                seu potencial para explorar, produzir e transformar conhecimento.
              </p>
            </article>

            <article class="about-block about-block-game">
              <h3><span aria-hidden="true">✦</span> O jogo</h3>
              <p>
                Nesse contexto, <strong>O Curioso Mundo de Sofia</strong> surge
                como uma iniciativa educativa que aproxima esses objetivos
                do universo infantojuvenil, utilizando tecnologia, ludicidade
                e aprendizagem interativa para estimular o interesse pela ciência.
              </p>
            </article>

            <ul class="about-verbs" aria-label="Nossos valores">
              <li>Explorar</li><li>Descobrir</li><li>Criar</li><li>Transformar</li>
            </ul>

            <blockquote class="about-closing">
              Acreditamos que a curiosidade não tem gênero e que toda menina
              deve ter a oportunidade de <strong>explorar, descobrir, criar
              e transformar o mundo por meio do conhecimento.</strong>
            </blockquote>
          </div>
      </section>
      <button id="fecharSobre" class="menu-panel-close" type="button" aria-label="Fechar sobre nós">X</button>
    `;
    const closeButton = overlay.querySelector("#fecharSobre");
    openMenuPanel(overlay, closeButton);
    closeButton.addEventListener("click", () => closeMenuPanel("#botaoSobre"));
  }

  getElement("#botaoCreditos").addEventListener("click", () => showCreditsScreen(true));
  getElement("#botaoSobre").addEventListener("click", showAboutOverlay);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const overlay = getElement("#endingOverlay");
    if (overlay?.hidden) return;
    if (overlay.classList.contains("overlay-menu-about")) closeMenuPanel("#botaoSobre");
    else if (overlay.classList.contains("overlay-menu-credits")) overlay.querySelector("#fecharCreditos")?.click();
  });

  function setupCometCursor() {
    const cursor = getElement("#cursorCometa");
    const supportsMouse = window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!cursor || !supportsMouse) return;

    document.body.classList.add("cursor-cometa");
    window.addEventListener("pointermove", (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add("visivel");
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("visivel");
    });
    window.addEventListener("blur", () => {
      cursor.classList.remove("visivel");
    });
  }

  setupCometCursor();

  function releaseMobileDirections() {
    heldDirections.clear();
    for (const key of Object.keys(mobileDirections)) mobileDirections[key] = false;
  }

  function setMobileMode(enabled) {
    mode = enabled ? "mobile" : "pc";
    getElement("#controlesMobile").style.display = enabled ? "block" : "none";
    getElement("#trocarModo").textContent = enabled ? "Modo: Mobile" : "Modo: PC";
    getElement("#dialogoContinuar").firstChild.textContent = enabled ? "Toque em " : "Pressione ";
    getElement("#container-jogo").classList.toggle("modo-mobile", enabled);
    releaseMobileDirections();
    updateOrientationNotice();
  }

  function requestLandscape() {
    if (mode !== "mobile" || orientationLockRequested) return;
    const orientation = screen.orientation;
    if (!orientation || typeof orientation.lock !== "function") return;

    try {
      const result = orientation.lock("landscape");
      if (result && typeof result.catch === "function") {
        result.catch(() => { orientationLockRequested = false; });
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
    requestAnimationFrame(() => { window.ZooGame?.scale?.refresh(); reflowDialogue(); });
  }

  function updateOrientationNotice() {
    const portrait = window.innerHeight > window.innerWidth;
    if (portrait) releaseMobileDirections();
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
      // Phaser transparente: o degradê do body continua por trás das áreas
      // sem tiles, tanto no jogo principal quanto nos minigames.
      transparent: true,
      backgroundColor: "rgba(0,0,0,0)",
      pixelArt: true,
      antialias: false,
      roundPixels: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: VIEW_WIDTH * RENDER_SCALE,
        height: VIEW_HEIGHT * RENDER_SCALE
      },
      input: { activePointers: 3, touch: { capture: true } },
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
          document.fonts.load('16px "DM Sans"'),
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
    if (window.SofiaTransitions.busy) return;
    if (menuPaused) {
      const menu = getElement("#telaInicial");
      menu.inert = true;
      window.SofiaTransitions.star(() => {
        menu.style.display = "none";
        getElement("#container-jogo").classList.remove("aguardando-inicio");
        menuPaused = false;
        const scene = window.ZooMainScene;
        scene?.input.keyboard?.resetKeys?.();
        scene?.scene.resume();
      });
      return;
    }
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
    telaInicial.inert = true;
    telaInicial.querySelectorAll("button").forEach(b => b.disabled = true);

    // Mantém a estrela; se o Safari exigir autorização de áudio, o vídeo oferece um toque adicional.
    window.SofiaTransitions.star(() => {
      telaInicial.style.display = "none";
      playInlineCutscene(getElement("#introVideo"), () => iniciarJogoReal());
    });
  });

  getElement("#trocarModo").addEventListener("click", () => {
    setMobileMode(mode !== "mobile");
    requestLandscape();
  });

  const heldDirections = new Map();
  function releaseDirectionPointer(event) {
    const direction = heldDirections.get(event.pointerId);
    if (!direction) return;
    heldDirections.delete(event.pointerId);
    mobileDirections[direction] = [...heldDirections.values()].includes(direction);
  }
  document.querySelectorAll("#controlesMobile button[data-direcao]").forEach((button) => {
    const direction = button.dataset.direcao;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      const scene = window.ZooMainScene;
      if (mode !== "mobile" || menuPaused || !scene || scene.dialogueOpen || scene.transitioning || scene.minigameOpen || window.SofiaTransitions.busy || innerHeight > innerWidth) return;
      heldDirections.set(event.pointerId, direction);
      mobileDirections[direction] = true;
      try { button.setPointerCapture(event.pointerId); } catch (_) { }
    });
    button.addEventListener("lostpointercapture", releaseDirectionPointer);
  });
  window.addEventListener("pointerup", releaseDirectionPointer, true);
  window.addEventListener("pointercancel", releaseDirectionPointer, true);
  const mobileControls = getElement("#controlesMobile");
  for (const type of ["contextmenu", "selectstart", "dragstart"]) {
    mobileControls.addEventListener(type, (event) => event.preventDefault());
  }

  getElement("#botaoInteragir").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    const scene = window.ZooMainScene;
    if (!scene || mode !== "mobile" || menuPaused || innerHeight > innerWidth || window.SofiaTransitions.busy) return;
    if (scene.dialogueOpen) {
      if (scene.dialogueVisible) scene.closeDialogue();
    } else if (!scene.minigameOpen && !scene.transitioning) {
      scene.playInteractionAnimation();
    }
  });
  getElement("#botaoInteragir").addEventListener("contextmenu", (event) => event.preventDefault());

  window.addEventListener("blur", () => { heldDirections.clear(); releaseMobileDirections(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { heldDirections.clear(); releaseMobileDirections(); } });
  updateAppHeight();
  window.addEventListener("resize", updateAppHeight);
  window.addEventListener("orientationchange", () => setTimeout(updateAppHeight, 250));
  document.addEventListener("fullscreenchange", () => { updateAppHeight(); orientationLockRequested = false; requestLandscape(); });
  document.addEventListener("webkitfullscreenchange", updateAppHeight);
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