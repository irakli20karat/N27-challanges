/** 
 * challange 1
*/

let original = `{"id": 1, "product": "Laptop", "price": 1200}`;
let obj = JSON.parse(original);
obj.discount = '20%';
original = JSON.stringify(obj);
console.log(original);


/** 
 * challange 2
*/

let userProfile = {
    name: `Irakli`,
    tag: `@IKA`,
    id: `123456`,
}

let stringified = JSON.stringify(userProfile);
console.log(stringified.tag); //undefined


/**
 * hw 1
*/

// Weather API
// source: WeatherAPI
/*
    {
        "location": {
            "name": "Tbilisi",
            "region": "Dushet'is Raioni",
            "country": "Georgia",
            "lat": 41.725,
            "lon": 44.7908,
            "tz_id": "Asia/Tbilisi",
            "localtime_epoch": 1769965011,
            "localtime": "2026-02-01 20:56"
        },
        "current": {
            "last_updated_epoch": 1769964300,
            "last_updated": "2026-02-01 20:45",
            "temp_c": 9.4,
            "temp_f": 48.9,
            "is_day": 0,
            "condition": {
                "text": "Partly Cloudy",
                "icon": "//cdn.weatherapi.com/weather/64x64/night/116.png",
                "code": 1003
            },
            "wind_mph": 7.6,
            "wind_kph": 12.2,
            "wind_degree": 327,
            "wind_dir": "NNW",
            "pressure_mb": 1016.0,
            "pressure_in": 30.0,
            "precip_mm": 0.0,
            "precip_in": 0.0,
            "humidity": 76,
            "cloud": 0,
            "feelslike_c": 7.6,
            "feelslike_f": 45.6,
            "windchill_c": 4.4,
            "windchill_f": 40.0,
            "heatindex_c": 6.8,
            "heatindex_f": 44.3,
            "dewpoint_c": 4.5,
            "dewpoint_f": 40.2,
            "vis_km": 10.0,
            "vis_miles": 6.0,
            "uv": 0.0,
            "gust_mph": 9.4,
            "gust_kph": 15.2,
            "short_rad": 0,
            "diff_rad": 0,
            "dni": 0,
            "gti": 0
        }
    }
*/

// Pokemon
// source: pokeapi.co/api
/*
    {
    "abilities": [
        {
        "ability": {
            "name": "ball-fetch",
            "url": "https://pokeapi.co/api/v2/ability/237/"
        },
        "is_hidden": false,
        "slot": 1
        },
        {
        "ability": {
            "name": "rattled",
            "url": "https://pokeapi.co/api/v2/ability/155/"
        },
        "is_hidden": true,
        "slot": 3
        }
    ],
    "base_experience": 54,
    "cries": {
        "latest": "https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/835.ogg",
        "legacy": null
    },
    "forms": [
        {
        "name": "yamper",
        "url": "https://pokeapi.co/api/v2/pokemon-form/835/"
        }
    ],
    "game_indices": [],
    "height": 3,
    "held_items": [],
    "id": 835,
    "is_default": true,
    "location_area_encounters": "https://pokeapi.co/api/v2/pokemon/835/encounters",
    "moves": [
        {
        "move": {
            "name": "sand-attack",
            "url": "https://pokeapi.co/api/v2/move/28/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "egg",
                "url": "https://pokeapi.co/api/v2/move-learn-method/2/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "tackle",
            "url": "https://pokeapi.co/api/v2/move/33/"
        },
        "version_group_details": [
            {
            "level_learned_at": 1,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": 1,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "double-edge",
            "url": "https://pokeapi.co/api/v2/move/38/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "egg",
                "url": "https://pokeapi.co/api/v2/move-learn-method/2/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "tail-whip",
            "url": "https://pokeapi.co/api/v2/move/39/"
        },
        "version_group_details": [
            {
            "level_learned_at": 1,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": 2,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "bite",
            "url": "https://pokeapi.co/api/v2/move/44/"
        },
        "version_group_details": [
            {
            "level_learned_at": 10,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "roar",
            "url": "https://pokeapi.co/api/v2/move/46/"
        },
        "version_group_details": [
            {
            "level_learned_at": 15,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "thunderbolt",
            "url": "https://pokeapi.co/api/v2/move/85/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "thunder-wave",
            "url": "https://pokeapi.co/api/v2/move/86/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "thunder",
            "url": "https://pokeapi.co/api/v2/move/87/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "dig",
            "url": "https://pokeapi.co/api/v2/move/91/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "swift",
            "url": "https://pokeapi.co/api/v2/move/129/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "rest",
            "url": "https://pokeapi.co/api/v2/move/156/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "substitute",
            "url": "https://pokeapi.co/api/v2/move/164/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "snore",
            "url": "https://pokeapi.co/api/v2/move/173/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "protect",
            "url": "https://pokeapi.co/api/v2/move/182/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "endure",
            "url": "https://pokeapi.co/api/v2/move/203/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "charm",
            "url": "https://pokeapi.co/api/v2/move/204/"
        },
        "version_group_details": [
            {
            "level_learned_at": 26,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            },
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "spark",
            "url": "https://pokeapi.co/api/v2/move/209/"
        },
        "version_group_details": [
            {
            "level_learned_at": 20,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "attract",
            "url": "https://pokeapi.co/api/v2/move/213/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "sleep-talk",
            "url": "https://pokeapi.co/api/v2/move/214/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "crunch",
            "url": "https://pokeapi.co/api/v2/move/242/"
        },
        "version_group_details": [
            {
            "level_learned_at": 30,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            },
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "uproar",
            "url": "https://pokeapi.co/api/v2/move/253/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "facade",
            "url": "https://pokeapi.co/api/v2/move/263/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "charge",
            "url": "https://pokeapi.co/api/v2/move/268/"
        },
        "version_group_details": [
            {
            "level_learned_at": 35,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "helping-hand",
            "url": "https://pokeapi.co/api/v2/move/270/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "howl",
            "url": "https://pokeapi.co/api/v2/move/336/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "egg",
                "url": "https://pokeapi.co/api/v2/move-learn-method/2/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "thunder-fang",
            "url": "https://pokeapi.co/api/v2/move/422/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "fire-fang",
            "url": "https://pokeapi.co/api/v2/move/424/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "discharge",
            "url": "https://pokeapi.co/api/v2/move/435/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "egg",
                "url": "https://pokeapi.co/api/v2/move-learn-method/2/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "electro-ball",
            "url": "https://pokeapi.co/api/v2/move/486/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "flame-charge",
            "url": "https://pokeapi.co/api/v2/move/488/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "egg",
                "url": "https://pokeapi.co/api/v2/move-learn-method/2/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "round",
            "url": "https://pokeapi.co/api/v2/move/496/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "volt-switch",
            "url": "https://pokeapi.co/api/v2/move/521/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "wild-charge",
            "url": "https://pokeapi.co/api/v2/move/528/"
        },
        "version_group_details": [
            {
            "level_learned_at": 40,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            },
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "snarl",
            "url": "https://pokeapi.co/api/v2/move/555/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "play-rough",
            "url": "https://pokeapi.co/api/v2/move/583/"
        },
        "version_group_details": [
            {
            "level_learned_at": 45,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            },
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "machine",
                "url": "https://pokeapi.co/api/v2/move-learn-method/4/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "nuzzle",
            "url": "https://pokeapi.co/api/v2/move/609/"
        },
        "version_group_details": [
            {
            "level_learned_at": 5,
            "move_learn_method": {
                "name": "level-up",
                "url": "https://pokeapi.co/api/v2/move-learn-method/1/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        },
        {
        "move": {
            "name": "rising-voltage",
            "url": "https://pokeapi.co/api/v2/move/804/"
        },
        "version_group_details": [
            {
            "level_learned_at": 0,
            "move_learn_method": {
                "name": "tutor",
                "url": "https://pokeapi.co/api/v2/move-learn-method/3/"
            },
            "order": null,
            "version_group": {
                "name": "sword-shield",
                "url": "https://pokeapi.co/api/v2/version-group/20/"
            }
            }
        ]
        }
    ],
    "name": "yamper",
    "order": 1016,
    "past_abilities": [],
    "past_stats": [],
    "past_types": [],
    "species": {
        "name": "yamper",
        "url": "https://pokeapi.co/api/v2/pokemon-species/835/"
    },
    "sprites": {
        "back_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/835.png",
        "back_female": null,
        "back_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/shiny/835.png",
        "back_shiny_female": null,
        "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/835.png",
        "front_female": null,
        "front_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/835.png",
        "front_shiny_female": null,
        "other": {
        "dream_world": {
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/835.svg",
            "front_female": null
        },
        "home": {
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/835.png",
            "front_female": null,
            "front_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/835.png",
            "front_shiny_female": null
        },
        "official-artwork": {
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/835.png",
            "front_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/835.png"
        },
        "showdown": {
            "back_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/back/835.gif",
            "back_female": null,
            "back_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/back/shiny/835.gif",
            "back_shiny_female": null,
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/835.gif",
            "front_female": null,
            "front_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/835.gif",
            "front_shiny_female": null
        }
        },
        "versions": {
        "generation-i": {
            "red-blue": {
            "back_default": null,
            "back_gray": null,
            "back_transparent": null,
            "front_default": null,
            "front_gray": null,
            "front_transparent": null
            },
            "yellow": {
            "back_default": null,
            "back_gray": null,
            "back_transparent": null,
            "front_default": null,
            "front_gray": null,
            "front_transparent": null
            }
        },
        "generation-ii": {
            "crystal": {
            "back_default": null,
            "back_shiny": null,
            "back_shiny_transparent": null,
            "back_transparent": null,
            "front_default": null,
            "front_shiny": null,
            "front_shiny_transparent": null,
            "front_transparent": null
            },
            "gold": {
            "back_default": null,
            "back_shiny": null,
            "front_default": null,
            "front_shiny": null,
            "front_transparent": null
            },
            "silver": {
            "back_default": null,
            "back_shiny": null,
            "front_default": null,
            "front_shiny": null,
            "front_transparent": null
            }
        },
        "generation-iii": {
            "emerald": {
            "front_default": null,
            "front_shiny": null
            },
            "firered-leafgreen": {
            "back_default": null,
            "back_shiny": null,
            "front_default": null,
            "front_shiny": null
            },
            "ruby-sapphire": {
            "back_default": null,
            "back_shiny": null,
            "front_default": null,
            "front_shiny": null
            }
        },
        "generation-iv": {
            "diamond-pearl": {
            "back_default": null,
            "back_female": null,
            "back_shiny": null,
            "back_shiny_female": null,
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            },
            "heartgold-soulsilver": {
            "back_default": null,
            "back_female": null,
            "back_shiny": null,
            "back_shiny_female": null,
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            },
            "platinum": {
            "back_default": null,
            "back_female": null,
            "back_shiny": null,
            "back_shiny_female": null,
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            }
        },
        "generation-ix": {
            "scarlet-violet": {
            "front_default": null,
            "front_female": null
            }
        },
        "generation-v": {
            "black-white": {
            "animated": {
                "back_default": null,
                "back_female": null,
                "back_shiny": null,
                "back_shiny_female": null,
                "front_default": null,
                "front_female": null,
                "front_shiny": null,
                "front_shiny_female": null
            },
            "back_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/back/835.png",
            "back_female": null,
            "back_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/back/shiny/835.png",
            "back_shiny_female": null,
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/835.png",
            "front_female": null,
            "front_shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/shiny/835.png",
            "front_shiny_female": null
            }
        },
        "generation-vi": {
            "omegaruby-alphasapphire": {
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            },
            "x-y": {
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            }
        },
        "generation-vii": {
            "icons": {
            "front_default": null,
            "front_female": null
            },
            "ultra-sun-ultra-moon": {
            "front_default": null,
            "front_female": null,
            "front_shiny": null,
            "front_shiny_female": null
            }
        },
        "generation-viii": {
            "brilliant-diamond-shining-pearl": {
            "front_default": null,
            "front_female": null
            },
            "icons": {
            "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/icons/835.png",
            "front_female": null
            }
        }
        }
    },
    "stats": [
        {
        "base_stat": 59,
        "effort": 1,
        "stat": {
            "name": "hp",
            "url": "https://pokeapi.co/api/v2/stat/1/"
        }
        },
        {
        "base_stat": 45,
        "effort": 0,
        "stat": {
            "name": "attack",
            "url": "https://pokeapi.co/api/v2/stat/2/"
        }
        },
        {
        "base_stat": 50,
        "effort": 0,
        "stat": {
            "name": "defense",
            "url": "https://pokeapi.co/api/v2/stat/3/"
        }
        },
        {
        "base_stat": 40,
        "effort": 0,
        "stat": {
            "name": "special-attack",
            "url": "https://pokeapi.co/api/v2/stat/4/"
        }
        },
        {
        "base_stat": 50,
        "effort": 0,
        "stat": {
            "name": "special-defense",
            "url": "https://pokeapi.co/api/v2/stat/5/"
        }
        },
        {
        "base_stat": 26,
        "effort": 0,
        "stat": {
            "name": "speed",
            "url": "https://pokeapi.co/api/v2/stat/6/"
        }
        }
    ],
    "types": [
        {
        "slot": 1,
        "type": {
            "name": "electric",
            "url": "https://pokeapi.co/api/v2/type/13/"
        }
        }
    ],
    "weight": 135
    }
*/

// Movie
// source: OMDb API
/*
    {
    "Title": "Scary Movie 3",
    "Year": "2003",
    "Rated": "PG-13",
    "Released": "24 Oct 2003",
    "Runtime": "84 min",
    "Genre": "Comedy",
    "Director": "David Zucker",
    "Writer": "Craig Mazin, Pat Proft, Shawn Wayans",
    "Actors": "Anna Faris, Charlie Sheen, Regina Hall",
    "Plot": "Cindy must investigate mysterious crop circles and video tapes, and help the President in preventing an alien invasion.",
    "Language": "English",
    "Country": "United States, Canada",
    "Awards": "2 wins & 4 nominations total",
    "Poster": "https://m.media-amazon.com/images/M/MV5BNDE2NTIyMjg2OF5BMl5BanBnXkFtZTYwNDEyMTg3._V1_SX300.jpg",
    "Ratings": [
        {
            "Source": "Internet Movie Database",
            "Value": "5.6/10"
        },
        {
            "Source": "Rotten Tomatoes",
            "Value": "36%"
        },
        {
            "Source": "Metacritic",
            "Value": "49/100"
        }
    ],
    "Metascore": "49",
    "imdbRating": "5.6",
    "imdbVotes": "168,709",
    "imdbID": "tt0306047",
    "Type": "movie",
    "DVD": "N/A",
    "BoxOffice": "$110,003,217",
    "Production": "N/A",
    "Website": "N/A",
    "Response": "True"
}
*/

/**
 * hw 2
*/

let user = {
    first_name: 'ika',
    last_name: 'sonia',
    username: 'sonia000',
    email: 'sonia03irakli@gmail.com',
    registration_date: '02/02/02',
    balance: '20.04',
}

const replacer = (key, val) => {
    if (key === "") return val;

    if (key === 'email' || key === 'username') {
        return val;
    }
    return undefined;
};


let stripped = JSON.stringify(user, replacer);
console.log(stripped);


/**
 * 1 "პერსონალური ბიბლიოთეკა"
*/

let myLibrary = {
    owner: `ika`,
    books: [
        {
            title: `The book`,
            author: `Robbin' Hood`,
            isRead: true,
        },
        {
            title: `2 Book 2`,
            author: `John Single-Alone`,
            isRead: false,
        },
        {
            title: `The book: Tokyo`,
            author: `Christian Morgan`,
            isRead: true,
        },
    ],
    address: `Tskneti street`
}

let converted = JSON.stringify(myLibrary);
console.log(converted, converted.length);


/**
 * 2 "მონაცემთა აღდგენა"
*/
console.log(`\n\n`)

let input = '{"status": "success", "data": {"count": 2, "users": [{"id": 1, "name": "დათო"}, {"id": 2, "name": "ლუკა"}]}}';
let parsed = JSON.parse(input);

parsed.data.users.forEach(e => {
    console.log(e);
});

parsed.data.users.push(
    {
        id: 3,
        name: `ika`,
    }
)

input = JSON.stringify(parsed);


/**
 * 3 "კრიტიკული შეცდომა"
*/

let nonValid = `{
    name: "ika",
    description: "Lorem ipsum
}`

// let parsedNonValid = JSON.parse(nonValid); // SyntaxError: Expected property name or '}' in JSON at position 6 (line 2 column 5)


/**
 * 4 "API Explorer"
*/

let jsonPlaceholder = 
`[
    {
        "userId": 1,
        "id": 1,
        "title": "delectus aut autem",
        "completed": false
        },
        {
        "userId": 1,
        "id": 2,
        "title": "quis ut nam facilis et officia qui",
        "completed": false
        },
        {
        "userId": 1,
        "id": 3,
        "title": "fugiat veniam minus",
        "completed": false
        },
        {
        "userId": 1,
        "id": 4,
        "title": "et porro tempora",
        "completed": true
        },
        {
        "userId": 1,
        "id": 5,
        "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
        "completed": false
    }
]`;

let parsedPlaceholder = JSON.parse(jsonPlaceholder);
parsedPlaceholder.forEach(e => {
    if(e.completed === true) {
        console.log(e);
    }  
})