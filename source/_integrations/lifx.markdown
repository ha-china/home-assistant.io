---
description: 将 LIFX 集成到 Home Assistant 的说明。
ha_release: 0.81
ha_domain: lifx
---

**LIFX** {% term integration %} 通过本地网络控制 [LIFX](https://www.lifx.com) 灯具，无需经过 LIFX 云。您可以用它来开关灯具、设置颜色和亮度，以及启动 LIFX 灯具支持的动画效果。

## 使用场景

- 当互联网连接中断时，灯具仍能正常响应，因为 Home Assistant 通过本地网络直接与灯具通信，而不是通过 LIFX 云。
- 将灯具用作通知。当门铃响起或洗衣机完成时，让客厅灯光闪烁，这能触及语音播报无法覆盖的人群。
- 通过在任何支持 Sky 效果的 LIFX 灯具上定时运行该效果，在日出中醒来，或在日落中入眠。
- 夜间仅使用 LIFX Ceiling 的上照灯或 LIFX Mirror 的背光灯柔和地照亮房间。需要更多光线时再打开另一个组件。
- 将主题“涂绘”到一组灯具上，让每盏灯显示其中一种颜色。在具有多个分区的灯具（如 Beam 或 Tile）上，主题会跨越各个分区展开。
- 在夜间（例如凌晨 2 点到 4 点）在 LIFX Clean 灯具上运行 HEV 循环，此时房间无人使用。

## 支持的设备

该集成支持所有 LIFX 灯具。您能获得哪些功能取决于灯具的能力：

- **白色灯具**，如 LIFX White 和 Filament，支持亮度调节，部分型号还支持色温调节。
- **彩色灯具**，如 LIFX Color、Mini、GU10、BR30、PAR38 和 Downlight，增加了完整的颜色控制。
- **多分区灯具**（multizone）拥有一条可单独控制的分区。
- **矩阵灯具**（matrix）拥有一块可单独控制的分区网格。
- **LIFX Clean** 灯具增加了 HEV LED。HEV 代表[高能可见光](https://www.lifx.com/pages/an-informational-guide-to-hev-disinfection)。LIFX 已[测试](https://support.lifx.com/hc/en-us/articles/14509275849623-Using-antibacterial-HEV-on-your-LIFX-Clean)其可消除表面上超过 90% 的金黄色葡萄球菌和大肠杆菌，具体取决于距离和时间。让这些 LED 运行一段设定时间称为一次 HEV 循环，或 Clean 循环。
- **LIFX Nightvision** 灯具增加了红外 LED。

{% note %}
有些灯具有多个版本在售。例如 Candle 和 Downlight 各有彩色版和仅色温版，而且只有部分版本的 Candle 拥有分区网格。Home Assistant 会询问灯具支持哪些功能，因此您只会看到它实际可用的控制项。
{% endnote %}

多分区和矩阵灯具支持额外效果，并可将涂绘的主题在其分区上展开。灯具属于哪个类别并不总是显而易见，以下列出：

- **多分区**：Beam、Indoor/Outdoor Neon Flex、Lightstrip、Permanent Outdoor、String 和 Z。
- **矩阵**：Candle Color、Ceiling、Luna、Mirror、Path、Spot、Tile 和 Tube。

运行固件 4 或更高版本的矩阵灯具还能运行 Sky 效果。这包括 LIFX Ceiling、Luna、Mirror、E26 Candle 和 E26 Tube，但不包括仍运行固件 3 的矩阵灯具，例如 E12 Candle。有关各类别功能的详细信息，请参阅[灯光效果](#light-effects)和[主题](#themes)。

## 不支持的设备

LIFX Switch 不受此集成支持，因为它不使用 LIFX LAN 协议。您可以改用 [Matter](/home-assistant/integrations/matter) 集成或 [HomeKit Controller](/home-assistant/integrations/homekit_controller) 集成将其添加到 Home Assistant。详情请参阅 [LIFX Switch](#lifx-switch)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "要添加的灯具的主机名或 IP 地址。仅填写此项时，Home Assistant 会询问该地址上应答的灯具它的身份。"
Serial number:
  description: "要添加的灯具的十二位序列号，印在灯具本身上，也显示在 LIFX 应用中。仅填写此项时，Home Assistant 会通过广播寻找应答该序列号的灯具，因此灯具必须位于 Home Assistant 可通过广播到达的网络中。"
{% endconfiguration_basic %}

Home Assistant 会在[网络配置](/home-assistant/integrations/network)中启用的每个网络上自动发现 LIFX 灯具。如果某个灯具未被发现，您可以手动添加，输入其主机、序列号或两者。如果两者都留空，Home Assistant 会搜索您的网络，并让您从找到的灯具中选择。

同时提供两者是最直接的方式，因为 Home Assistant 会直接与该地址通信，无需先搜索灯具。只提供主机适用于您不知道序列号的情况；而当灯具位于 Home Assistant 无法通过广播到达的网络时，这两种方式之一是必需的，因为仅凭序列号只能通过广播来解析。

## 设备名称与区域

添加 LIFX 设备时，它会以 LIFX 应用中的标签命名，并被放入以其分组命名的区域（area）中。如果尚无该名称的区域，Home Assistant 会创建它。

## 更改灯具的地址

如果灯具的 IP 地址发生变化，Home Assistant 通常会自行获取变更，因为 DHCP、Zeroconf/HomeKit 和广播发现都可以更新已添加灯具的地址。

要手动更改地址，例如对于位于 Home Assistant 无法通过广播到达的网络中的灯具，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **LIFX**，打开灯具旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。输入新的主机。Home Assistant 会询问该地址上的灯具它的身份，如果它与您正在重新配置的灯具不同，则会拒绝更改。

## 支持的功能

**LIFX** 集成提供以下实体（entity）。

### 灯光

- **Light**
  - **描述**：控制灯具的电源、亮度、颜色和效果。该实体使用设备名称。
  - **适用于**：所有 LIFX 灯具
  - **备注**：颜色、色温和过渡支持取决于型号。多分区或矩阵灯具显示单一颜色，即所有分区的平均值。Home Assistant 无法显示每个分区的颜色。

- **Uplight** 和 **Downlight**
  - **描述**：控制 LIFX Ceiling 的两个组件。上照灯照射天花板，下照灯照亮房间。
  - **适用于**：LIFX Ceiling 灯具
  - **备注**：默认禁用。请参阅 [Ceiling 和 Mirror 组件](#ceiling-and-mirror-components)。

- **Front** 和 **Back**
  - **描述**：控制 LIFX Mirror 的两个组件。前灯是围绕镜面玻璃、朝向房间的光环。背光灯照亮镜子后面的墙壁。
  - **适用于**：LIFX Mirror 灯具
  - **备注**：默认禁用。请参阅 [Ceiling 和 Mirror 组件](#ceiling-and-mirror-components)。

#### Ceiling 和 Mirror 组件

默认情况下，LIFX Ceiling 和 LIFX Mirror 各显示为一盏灯。它们各自还有两个可以单独启用和控制的组件。主灯实体始终控制整盏灯。启用或禁用一个组件的灯实体会对另一个组件产生相同效果。Home Assistant 在控制一个组件时需要知道另一个组件的状态，例如决定关闭其中一个时是否应关闭整盏灯的电源。禁用主灯实体也会禁用其组件，启用一个组件也会启用主灯实体。

- 关闭一个组件不会影响另一个。如果一个组件已关闭而另一个被关闭，主灯实体将改为断电。
- Home Assistant 会尝试以组件关闭时的颜色和亮度将其重新打开，即使重启后也是如此。这并不总是可行。如果期间在 LIFX 应用中更改了颜色，组件将以新颜色打开。如果 Home Assistant 不知道亮度，它会使用另一个组件的亮度。如果这也无法实现，它会将组件设置为 80% 亮度。
- 我们建议使用 Home Assistant 来开关组件，因为它在关闭组件时会保存组件的颜色和亮度。这使组件更有可能以原样重新打开。
- 组件无法运行效果。请在主灯实体上启动效果，效果会作用于整盏灯。

### 按钮

- **Identify**
  - **描述**：让灯具以最大亮度闪烁三次，然后恢复到之前的状态。如果灯具处于关闭状态，会在闪烁期间打开，之后再次关闭。
  - **适用于**：所有 LIFX 灯具

- **Restart**
  - **描述**：以与物理断电重启相同的方式重启灯具。这是让灯具请求新 DHCP 租约的好方法。
  - **适用于**：所有 LIFX 灯具

两个按钮都是配置实体。

### 选择器

- **Infrared brightness**
  - **描述**：设置可见亮度较低时红外 LED 的运行亮度。
  - **选项**：`Disabled`、`25%`、`50%` 或 `100%`
  - **适用于**：LIFX Nightvision 灯具
  - **备注**：配置实体。在自动化或脚本中，使用 [**Select option**](/home-assistant/actions/select.select_option/) 动作（action）来更改它。

- **Mood**
  - **描述**：以 LIFX 应用的方式将应用中的某个 Mood 应用到灯具。
  - **选项**：任何[可用主题](#themes)，以类别和名称显示
  - **适用于**：多分区和矩阵灯具
  - **备注**：配置实体。它会显示 Home Assistant 通过此选择器或 [**Set mood**](/home-assistant/actions/lifx.set_mood/) 动作应用的 Mood，只要灯具仍显示它。对灯具的任何更改（包括亮度）都会将其设为未知，启动或停止效果也是如此。在 Move 效果运行期间应用 Mood 时它也会保持未知，即使 Move 继续使用该 Mood。Home Assistant 重启后它也是未知的，并且不会跟随在 LIFX 应用中选择的 Mood。

- **Theme**
  - **描述**：将内置主题之一涂绘到灯具上。
  - **选项**：任何[可用主题](#themes)，以类别和名称显示。列表还保留[已重命名的主题](#themes)，它们涂绘的是其对应的新主题。
  - **适用于**：多分区和矩阵灯具
  - **备注**：配置实体。它会显示 Home Assistant 通过此选择器、[**Paint theme**](/home-assistant/actions/lifx.paint_theme/) 动作或 Morph 效果涂绘的主题，只要灯具仍显示它。它在与 **Mood** 相同的情况下变为未知，在 Move 效果运行期间也是如此，即使 Move 是以主题启动的。应用 Mood 会将其设为未知，涂绘主题会将 **Mood** 设为未知。

### 传感器

- **RSSI**
  - **描述**：报告灯具当前的 Wi-Fi 信号强度。
  - **适用于**：所有 LIFX 灯具
  - **备注**：诊断实体，[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。要使用它，请先启用该实体。Home Assistant 仅在实体启用时才向灯具询问信号强度，从而在每次更新时节省一次请求。单位取决于灯具的固件。

### 二元传感器

- **Clean cycle**
  - **描述**：指示当前是否正在运行 HEV 循环。
  - **适用于**：LIFX Clean 灯具
  - **备注**：诊断实体。

### 灯光效果

LIFX 灯具可以运行动画效果。有些效果由 Home Assistant 生成并发送到灯具，另一些则在灯具自身的固件上运行。

灯具提供哪些效果取决于其类型：

- 白色灯具：Pulse 和 Stop。
- 彩色灯具：Color loop、Pulse 和 Stop。
- 多分区灯具，如 LIFX Z、Beam 和 Neon Flex：Color loop、Move、Pulse 和 Stop。
- 矩阵灯具，如 LIFX Ceiling、Tile、Candle、Path 和 Tube：Color loop、Flame、Morph、Pulse 和 Stop，运行固件 4 或更高版本的灯具还支持 Sky。
- LIFX Mirror：矩阵灯具提供的所有效果，外加 [Color sweep](/home-assistant/actions/lifx.effect_colorsweep/)。LIFX 应用将此效果作为 **Makeup Check** 提供，即 Mirror 的 **FX** 按钮的默认动作。

LIFX 手机应用将 Sky 效果拆分为三个独立效果：**Clouds**、**Sunrise** 和 **Sunset**。在 Home Assistant 中，它们是一个带有 **Sky type** 选项的动作。

要以默认设置启动效果，请使用 [**Turn on light**](/home-assistant/actions/light.turn_on/) 动作的 **Effect** 选项：

{% example %}
automation: |
  alias: "Start a LIFX pulse effect"
  triggers:
    - trigger: state
      entity_id: binary_sensor.office_motion
      to: "on"
  actions:
    - action: light.turn_on
      target:
        entity_id:
          - light.office
          - light.kitchen
      data:
        effect: effect_pulse
{% endexample %}

要控制效果的外观，请改用其专用动作。每个动作都在[动作列表](#list-of-actions)中说明。

无论灯具处于开启还是关闭状态，固件效果都可以启动和停止。默认情况下，启动效果会打开灯具。将 **Power on** 设置为 false 可保持电源状态不变。

### 主题

该集成包含 369 个预定义主题。除 Library 外的每个类别都与 LIFX 应用中的类别对应，并包含相同的主题。Library 主题是 LIFX 应用中没有的额外主题。

可以使用 [**Paint theme**](/home-assistant/actions/lifx.paint_theme/) 动作将主题涂绘到任何 LIFX 灯具上。多分区或矩阵灯具会将主题在其分区上展开，而单分区灯具会从主题中随机选取一种颜色。

您也可以在启动 [**Move 效果**](/home-assistant/actions/lifx.effect_move/)或 [**Morph 效果**](/home-assistant/actions/lifx.effect_morph/)时设置主题。要从设备页面手动应用主题，请使用多分区和矩阵灯具具有的 **Theme** 选择实体。

这些主题同时兼作 LIFX 应用的 Moods。[**Set mood**](/home-assistant/actions/lifx.set_mood/) 动作和 **Mood** 选择器以 LIFX 应用的方式应用主题，而 **Paint theme** 则保持 Home Assistant 自己的安排。每个主题下拉菜单都以类别和名称显示每个主题，例如 **Moods > Dream**。

以下主题可用：

| 类别 | 主题 |
| --- | --- |
| Moods | `blissful`, `cheerful`, `dream`, `energizing`, `focus`, `gentle`, `mellow`, `peaceful`, `powerful`, `pride`, `romance`, `sleepy`, `soothing`, `tranquil`, `warming` |
| Nature | `aurora`, `beach`, `clouds`, `coral_reef`, `forrest`, `ocean`, `outback`, `storm_front`, `summer_dusk` |
| Holidays | `calaveras`, `canada_day`, `christmas`, `diwali`, `festive`, `fireworks_finale`, `halloween`, `hanukkah`, `independence`, `kwanzaa`, `memorial_day`, `oktoberfest`, `ramadan`, `st_patricks_day`, `thanksgiving`, `valentines` |
| Music | `classic_rock`, `classical`, `dance_pop`, `disco`, `funk`, `garage_rock`, `hip_hop_rap`, `indie_pop`, `jazz`, `lo_fi`, `pop`, `psychedelic_rock`, `punk`, `synthwave` |
| Space | `earth`, `jupiter`, `mars`, `mercury`, `moon`, `neptune`, `pluto`, `saturn`, `sun`, `uranus`, `venus` |
| Play | `exciting`, `fantasy`, `party`, `sci_fi`, `spacey`, `stardust`, `zombie` |
| Art Series | `bijutsukai`, `gauguin`, `hokusai`, `kandinsky`, `klimt`, `marc`, `matisse`, `mondrian`, `monet`, `munch`, `rousseau`, `van_gogh`, `vermeer` |
| Worldly | `afghanistan`, `albania`, `algeria`, `andorra`, `angola`, `antigua_and_barbuda`, `argentina`, `armenia`, `australia`, `austria`, `azerbaijan`, `bahamas`, `bahrain`, `bangladesh`, `barbados`, `belarus`, `belgium`, `belize`, `benin`, `bhutan`, `bolivia`, `bosnia_and_herzegovina`, `botswana`, `brazil`, `brunei`, `bulgaria`, `burkina_faso`, `burundi`, `cabo_verde`, `cambodia`, `cameroon`, `canada`, `central_african_republic`, `chad`, `chile`, `china`, `colombia`, `comoros`, `costa_rica`, `cote_divoire`, `croatia`, `cuba`, `curacao`, `cyprus`, `czechia`, `denmark`, `djibouti`, `dominica`, `dominican_republic`, `dr_congo`, `ecuador`, `egypt`, `el_salvador`, `england`, `equatorial_guinea`, `eritrea`, `estonia`, `eswatini`, `ethiopia`, `european_union`, `fiji`, `finland`, `france`, `gabon`, `gambia`, `georgia`, `germany`, `ghana`, `greece`, `grenada`, `guatemala`, `guinea`, `guinea_bissau`, `guyana`, `haiti`, `honduras`, `hong_kong`, `hungary`, `iceland`, `india`, `indonesia`, `iran`, `iraq`, `israel`, `italy`, `jamaica`, `japan`, `jordan`, `kazakhstan`, `kenya`, `kiribati`, `kosovo`, `kuwait`, `kyrgyzstan`, `laos`, `latvia`, `lebanon`, `lesotho`, `liberia`, `libya`, `liechtenstein`, `lithuania`, `luxembourg`, `madagascar`, `malawi`, `malaysia`, `maldives`, `mali`, `malta`, `marshall_islands`, `mauritania`, `mauritius`, `mexico`, `micronesia`, `moldova`, `monaco`, `mongolia`, `montenegro`, `morocco`, `mozambique`, `myanmar`, `namibia`, `nauru`, `nepal`, `netherlands`, `new_zealand`, `nicaragua`, `niger`, `nigeria`, `north_korea`, `north_macedonia`, `northern_ireland`, `norway`, `oman`, `pakistan`, `palau`, `palestine`, `panama`, `papua_new_guinea`, `paraguay`, `peru`, `philippines`, `poland`, `portugal`, `puerto_rico`, `qatar`, `republic_of_ireland`, `republic_of_the_congo`, `romania`, `russia`, `rwanda`, `saint_kitts_and_nevis`, `saint_lucia`, `saint_vincent_and_the_grenadines`, `samoa`, `san_marino`, `sao_tome_and_principe`, `saudi_arabia`, `scotland`, `senegal`, `serbia`, `seychelles`, `sierra_leone`, `singapore`, `slovakia`, `slovenia`, `solomon_islands`, `somalia`, `south_africa`, `south_korea`, `south_sudan`, `spain`, `sri_lanka`, `sudan`, `suriname`, `sweden`, `switzerland`, `syria`, `taiwan`, `tajikistan`, `tanzania`, `thailand`, `timor_leste`, `togo`, `tonga`, `trinidad_and_tobago`, `tunisia`, `turkiye`, `turkmenistan`, `tuvalu`, `uganda`, `ukraine`, `united_arab_emirates`, `united_kingdom`, `uruguay`, `usa`, `uzbekistan`, `vanuatu`, `vatican_city`, `venezuela`, `vietnam`, `wales`, `yemen`, `zambia`, `zimbabwe` |
| Archives | `arlington`, `autumn_table`, `baubles`, `be_my_valentine`, `bedroom_glow_up`, `blood_moon`, `bloodlust`, `book_of_the_dead`, `candy_cane`, `candy_cane_twist`, `cranberry_harvest`, `crystal_twist`, `deck_the_halls`, `dinner_for_two`, `eternal`, `extraterrestrial`, `fall`, `fright_night`, `ghostly`, `gold_star`, `graveyard_chill`, `haunted_fog`, `leprechaun_treasure`, `lucky_shamrock`, `menorah`, `midnight_shadows`, `mistletoe`, `molly_malone`, `movie_night_romance`, `old_glory`, `parade`, `paranormal`, `pine_glow`, `poppy`, `pumpkin_glow`, `pumpkin_party`, `pumpkin_spice`, `redrum`, `sage_and_cedar`, `santas_candy`, `santas_workshop`, `scream_queen`, `self_care_sanctuary`, `slasher`, `snake_banisher`, `snowflake`, `spiders_lair`, `taps`, `the_tricolour`, `toxic_cauldron`, `turkey_dinner`, `vampires_den`, `warm_ember`, `whats_the_craic`, `wheat_glow`, `winter_night`, `winter_wonderland`, `witchs_ritual`, `witchy`, `zombie_apocalypse` |
| Library | `arctic`, `autumn`, `bias_lighting`, `cherry_blossom`, `cyberpunk`, `deep_sea`, `desert`, `epic`, `evening`, `galaxy`, `hygge`, `neon`, `relaxing`, `serene`, `sports`, `spring`, `tropical`, `vaporwave`, `water` |

为与 LIFX 应用保持一致，一些主题已被重命名或停用。旧名称仍然有效，因此现有自动化会继续运行，但新内容请使用替代名称：

| 主题 | 改用 |
| --- | --- |
| `aurora_borealis` | `aurora` |
| `energising` | `energizing` |
| `fire` | `warm_ember` |
| `focusing` | `gentle` |
| `forest` | `forrest` |
| `holly` | `christmas` |
| `intense` | `fantasy` |
| `love` | `romance` |
| `proud` | `pride` |
| `pumpkin` | `pumpkin_spice` |
| `santa` | `candy_cane` |
| `shamrock` | `st_patricks_day` |

{% include integrations/actions.md %}

## LIFX 自动化示例
以下是一些使用 LIFX 集成所提供动作的自动化示例：

{% include docs/paste_yaml_tip.md %}

### 自动化：按门铃时闪烁灯光

让客厅灯光脉冲闪烁几次，这样即使把门铃声音调低，你也能注意到有人按门铃。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **到**：On
- **动作**：LIFX: Pulse effect
  - **目标**：客厅（`light.living_room`）
  - **模式**：Breathe
  - **颜色名称**：`white`
  - **循环次数**：`3`

使用蓝图即可选择传感器、灯光和闪烁颜色，无需编写任何 YAML。

{% blueprint_example blueprint="lifx/pulse_on_state_change.yaml" %}

### 自动化：傍晚在天花板灯上显示天空场景

在日落时，在 LIFX Ceiling 灯上启动 Sky 效果，使用缓慢的日落场景。之后若要让灯光恢复正常控制，请使用 [**停止效果**](/home-assistant/actions/lifx.effect_stop/) 动作。

- **触发器**：日落
- **动作**：LIFX: Sky effect
  - **目标**：卧室天花板（`light.bedroom_ceiling`）
  - **天空类型**：Sunset
  - **速度**：`120` 秒

使用蓝图可以选择灯光、天空类型、速度，以及日落之后多久启动效果。

{% blueprint_example blueprint="lifx/sky_effect_at_sunset.yaml" %}

### 自动化：夜间运行 HEV 循环

每天凌晨 2 点，在 LIFX Clean 灯上启动一个两小时的 HEV 循环。该示例的运行时间为凌晨 2 点到 4 点，此时房间最可能是空的。如果你的作息不同，请调整开始时间。我们强烈建议每个循环至少连续运行两小时。

- **触发器**：时间
  - **在**：`02:00`
- **动作**：LIFX: Set HEV cycle state
  - **目标**：浴室（`light.bathroom`）
  - **启用**：On
  - **持续时间**：`7200` 秒

使用蓝图可以选择开始时间、LIFX Clean 灯，以及循环运行的时长。

{% blueprint_example blueprint="lifx/clean_cycle_overnight.yaml" %}

## 数据更新

**LIFX** 集成每 10 秒通过本地网络{% term polling "polling 轮询" %}每盏灯一次。在 Home Assistant 之外所做的更改（例如通过 LIFX 应用或墙壁开关）可能需要这么长时间才会显示出来。当 Home Assistant 更改灯光或启动效果后，它会立即重新读取灯光状态，并在过渡结束后再读取一次，而不是等待下一次轮询。

未响应轮询的灯会继续显示其最后已知的状态。只有连续错过三次轮询后，它才会变为不可用，而任何一次响应都会重置计数。这样可以在繁忙的 Wi-Fi 或 Thread 网络上偶发丢包时，避免灯光闪烁为不可用状态。

Home Assistant 还会每 15 分钟搜索一次 LIFX 灯，以发现新灯并更新已添加灯的地址。Zeroconf/HomeKit 和 DHCP 发现也能找到灯。

## 已知限制

### 从单个 LIFX 条目升级

较旧版本的集成可能会将所有 LIFX 灯添加到一个共享的 **LIFX** 条目下。升级时该条目会被移除，因为它不保存任何灯的地址。随后每盏灯都会被重新发现，并作为各自的条目提供，请从 {% my integrations title="**设置** > **设备与服务**" %} 中添加它们。

### Sky 效果

Sky 效果需要运行固件 4 或更高版本的矩阵灯。对于仍运行固件 3 的矩阵灯（例如 E12 Candle），不会提供此效果。

### Ceiling 和 Mirror 组件上的效果

LIFX Ceiling 或 Mirror 的组件实体无法运行效果。请改为在主灯实体上启动效果，效果会作用于整盏灯。更多详情，请参阅 [Ceiling 和 Mirror 组件](#ceiling-and-mirror-components)。

### 矩阵灯上的单个区域

Home Assistant 无法设置矩阵灯（例如 Tile、Ceiling 或 Mirror）上单个区域的颜色。[**设置状态**](/home-assistant/actions/lifx.set_state/) 动作的 **Zones** 选项仅适用于多区域灯。要在矩阵灯上显示多种颜色，请使用 [**绘制主题**](/home-assistant/actions/lifx.paint_theme/) 动作或某种效果。

### HomeKit Accessory Protocol

大多数 LIFX 设备还通过 HomeKit Accessory Protocol（HAP）支持 Apple HomeKit。如果设备尚未通过 Apple 设备添加到 HomeKit，你可以改用 [HomeKit Controller](/home-assistant/integrations/homekit_controller) 集成将其添加到 Home Assistant。

与该集成相比，HomeKit Controller 提供推送更新、加密通信，并且网络流量明显更少。它还允许你使用该集成不支持的 LIFX 设备。

支持 HAP 且尚未添加到原生 HomeKit 的设备会被两种方式同时发现。你可以为同一设备同时设置两个集成，也可以忽略不需要的发现。

### LIFX Switch

该集成不支持 LIFX Switch。你有另外两种方式将其添加到 Home Assistant。

运行 [固件 4.100](https://support.lifx.com/hc/en-us/articles/34857864915095-Matter-Firmware-Updates-for-LIFX-Devices) 或更高版本的 LIFX Switch 支持通过 Wi-Fi 使用 Matter，因此你可以使用 [Matter](/home-assistant/integrations/matter) 集成添加它。如果该开关已与其他生态系统（例如 Apple Home 或 Google Home）配对，请先使用该应用生成新的配对码，然后再将其添加到 Home Assistant。

你也可以将 [HomeKit Controller](/home-assistant/integrations/homekit_controller) 集成用于运行 [固件 3.90](https://support.lifx.com/hc/en-us/articles/14509330704663-Switch-3-90-Update-Legacy-Non-Matter-Firmware) 或更高版本的 LIFX Switch。请先按照 LIFX 文档获取 HomeKit 配对码，因为设置过程中需要用到它。如果你不使用 Apple Home，此选项可以让开关完全保留在 Home Assistant 中。

使用 HomeKit Controller 时，开关上的每个按钮都会被发现为[无状态开关](/home-assistant/integrations/homekit_controller#stateless-switches-and-sensors)，而不会作为实体出现在 Home Assistant 中。配置为连接非 LIFX 设备的继电器则会显示为普通开关。

## 故障排除

### 灯未被发现

LIFX 灯通过 LIFX UDP 广播、Zeroconf、HomeKit 和 DHCP 被发现。广播、Zeroconf 和 HomeKit 发现都需要 Home Assistant 在与灯相同的子网上拥有[网络接口](/home-assistant/integrations/network)。

要解决此问题，请尝试以下步骤：

1. 如果你有多个网络接口，请确保在[网络配置](/home-assistant/integrations/network)中启用了与灯位于同一子网的那个接口。
2. 如果你的灯位于 Home Assistant 无法直接访问的独立网络上，请改为按主机手动添加每盏灯。仅凭序列号在这里不起作用，因为 Home Assistant 必须通过广播才能解析序列号。

### LIFX Switch 未被发现

#### 症状："Cannot add pairing as device can no longer be found"

在使用 [HomeKit Controller](/home-assistant/integrations/homekit_controller) 集成添加 LIFX Switch 时，开关未被发现，或设置失败并显示此消息。

#### 描述

LIFX Switch 只在启动后的 15 分钟内广播其 HomeKit 支持。

#### 解决方案

[重启你的 LIFX Switch](https://support.lifx.com/hc/en-us/articles/14509114093335-Troubleshooting-Switch)，然后在 15 分钟内重新开始设置。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
