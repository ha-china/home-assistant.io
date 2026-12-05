---
description: 在 Home Assistant 中设置 Hunter Douglas PowerView 场景的说明。
ha_release: 0.15
ha_domain: hunterdouglas_powerview
---

**Hunter Douglas PowerView** {% term integration %} 集成（integration）允许您将 [Hunter Douglas PowerView](https://www.hunterdouglas.com/smart-automation) 设备集成到 Home Assistant 中。在欧洲和澳大利亚，该产品也以 Luxaflex Powerview 品牌名称销售[如其网站所述](https://www.hunterdouglasgroup.com/worldwide-offices/)，但此集成应适用于这两个品牌。

目前 Home Assistant 支持以下设备类型：

- 按钮
- 窗帘
- 数字
- 场景
- 选择
- 传感器

{% include integrations/config_flow.md %}

## 网关功能

### 第一代 + 第二代

当所有调用都直接通过 Powerview 应用程序或 Home Assistant 本身进行时，第一代和第二代网关与 Home Assistant 配合使用效果更好。

第一代和第二代 Pebble 遥控器使用专有的低功耗蓝牙（PLE），不会将窗帘位置变化报告回网关。

这将导致 Home Assistant 中显示的窗帘位置不正确。

{% note %}
对窗帘实体（entity）调用更新实体操作（`homeassistant.update_entity`）将触发网关唤醒窗帘并报告其当前位置。

下面[提供了一个示例自动化（automation）](#force-update-shade-position)适用于市电供电的窗帘。虽然该自动化也适用于电池供电的窗帘，但会很快耗尽这些设备的电池。
{% endnote %}

### 第三代

第三代引入了 RF 无线电 Pebble 遥控器。

第三代窗帘会自动将位置变化报告回网关。它们应该能正确显示在 Home Assistant 中，无需任何额外的自动化或位置方面的考虑。

## 窗帘

{% note %}
即使未列出，您的窗帘可能仍然可以正常工作。如果遇到问题，请在社区论坛上提出功能请求。
{% endnote %}

| 名称（类型）                              | 功能                            |
| :---------------------------------------- | :------------------------------ |
| AC Roller  (49)                           | Bottom Up                       |
| Banded Shades (52)                        | Bottom Up                       |
| Bottom Up (5)                             | Bottom Up                       |
| Curtain, Left Stack (69)                  | Vertical                        |
| Curtain, Right Stack (70)                 | Vertical                        |
| Curtain, Split Stack (71)                 | Vertical                        |
| Facette (43)                              | Bottom Up TiltOnClosed 90°      |
| Designer Roller (1)                       | Bottom Up                       |
| Duette (6)                                | Bottom Up                       |
| Duette, Top Down Bottom Up (8)            | Top Down Bottom Up              |
| Duette and Applause SkyLift (10)          | Bottom Up                       |
| Duette Architella, Top Down Bottom Up (9) | Top Down Bottom Up              |
| Duette DuoLite, Top Down Bottom Up (9)    | Top Down Bottom Up              |
| Duolite Lift (79)                         | Dual Shade Overlapped           |
| M25T Roller Blind (42)                    | Bottom Up                       |
| Palm Beach Shutters (66)                  | Tilt Only 180°                  |
| Pirouette (18)                            | Bottom Up TiltOnClosed 90°      |
| Pleated, Top Down Bottom Up (47)          | Top Down Bottom Up              |
| Provenance Woven Wood (19)                | Bottom Up                       |
| Roman (4)                                 | Bottom Up                       |
| Silhouette (23)                           | Bottom Up TiltOnClosed 90°      |
| Silhouette Duolite (38)                   | Dual Shade Overlapped Tilt 90°  |
| Skyline Panel, Left Stack (26)            | Vertical                        |
| Skyline Panel, Right Stack (27)           | Vertical                        |
| Skyline Panel, Split Stack (28)           | Vertical                        |
| Top Down (7)                              | Top Down                        |
| Twist (44)                                | Bottom Up TiltOnClosed 180°     |
| Venetian, Tilt Anywhere (51)              | Bottom Up TiltAnywhere 180°     |
| Venetian, Tilt Anywhere (62)              | Bottom Up TiltAnywhere 180°     |
| Vertical Slats, Left Stack (54)           | Vertical TiltAnywhere 180°      |
| Vertical Slats, Right Stack (55)           | Vertical TiltAnywhere 180°      |
| Vertical Slats, Split Stack (56)          | Vertical TiltAnywhere 180°      |
| Vignette (31)                             | Bottom Up                       |
| Vignette (32)                             | Bottom Up                       |
| Vignette (84)                             | Bottom Up                       |
| Vignette Duolite (65)                     | Dual Shade Overlapped           |

## 功能信息

### Bottom Up

这些窗帘仅提供传统窗帘的简单上下移动功能。

### Top Down

这些窗帘提供一种与传统窗帘相反的独特移动方式，窗帘固定在地板上并从顶部向下放。

### Top Down Bottom Up（TDBU）

TDBU 窗帘由两条导轨组成，由分别指定为顶部和底部的两个电机控制，中间是面料。
顶部和底部可以独立移动以覆盖窗户的不同部分，但不能越过对方。

每个窗帘将创建两个不同的实体：顶部和底部。

#### 顶部实体

- “向上/打开”将把顶部导轨移动到窗户底部，并将底部导轨设置为其关闭位置。
- “向下/关闭”将把顶部导轨移动到窗户顶部，并将底部导轨设置为其关闭位置。
- “位置”是顶部导轨可以从窗户顶部（0）移动到底部（100）的位置。
- 顶部导轨的位置不能越过底部导轨的位置。如果您设置了一个不可能的位置，该位置将回退到最接近所请求值的可能值。

#### 底部实体

- “向上/打开”将把底部导轨移动到窗户顶部，并将顶部导轨设置为其关闭位置。
- “向下/关闭”将把底部导轨移动到窗户底部，并将顶部导轨设置为其关闭位置。
- “位置”是底部导轨可以从窗户底部（0）移动到顶部（100）的位置。
- 底部导轨的位置不能越过顶部导轨的位置。如果您设置了一个不可能的位置，该位置将回退到最接近所请求值的可能值。

### 关闭时倾斜

具有关闭时倾斜功能的窗帘仅允许在关闭状态下倾斜，并且当窗帘从关闭位置移动时会自动关闭叶片。

### 任意位置倾斜

这些窗帘可以在任何位置倾斜，不需要窗帘处于打开或关闭状态即可调整倾斜位置。

### 双层重叠窗帘

这些窗帘由连接到单条导轨上的两块面料组成。前帘是纱质的，后帘是不透明的，两个面板都不能独立于另一个移动。

每个窗帘将创建三个不同的实体：前帘、后帘和组合。

#### 前帘实体

- “向上/打开”将把前帘移动到天花板
- “向下/关闭”将把前帘移动到地板
- 由于前帘的定位需要后部不透明帘完全打开，任何移动都会强制后帘打开

#### 后帘实体

- “向上/打开”将把后帘移动到天花板
- “向下/关闭”将把后帘移动到地板
- 由于后帘的定位需要前部纱帘完全关闭，任何移动都会强制前帘关闭

#### 组合实体

- “向上/打开”将把前帘和后帘移动到天花板
- “向下/关闭”将把前帘和后帘移动到地板
- 此实体将两个实体的移动合二为一
  - 0-50 代表后帘
  - 51-100 代表前帘
- 对于支持倾斜的窗帘，此实体也将具有倾斜功能
  - 倾斜时前部纱帘需要完全关闭，这会自动发生

## 按钮

### 校准

{% important %}
仅限第一代和第二代。
{% endimportant %}
启动窗帘位置的校准。对于带有拉绳升降系统的 Duette 类型窗帘，校准是常见需求，而对于卷帘类型则较少需要。

### 识别

识别将“轻移”窗帘位置，作为一种诊断工具，以确保您尝试移动的窗帘既是目标窗帘又能正常通信。

### 收藏

{% important %}
仅限第一代和第二代。
{% endimportant %}

将窗帘移动到设备上物理编程的收藏位置。这将执行与 Pebble 遥控器上的心形按钮相同的移动。

## 选择实体

### 电源类型

{% important %}
仅限第一代和第二代。
{% endimportant %}

设置所连接电源的类型。可用选项为硬接线电源、电池棒和充电电池。

## 数字实体

### 速度

{% important %}
仅限第三代。
{% endimportant %}

速度控制窗帘的移动速度。Hunter Douglas 的默认速度为 0；将其设置为更高的值将提高窗帘的速度。

## 自动化示例

### 调用 Powerview 场景

``` yaml
alias: "Blinds closed at night"
triggers:
  - trigger: time
    at: "18:00:00"
actions:
  - action: scene.turn_on
    target:
      entity_id: scene.10877
```

### 强制更新窗帘位置

不建议对电池供电的窗帘使用此自动化。

``` yaml
alias: "Force Update"
description: "Update the position of defined shades"
triggers:
  - trigger: time_pattern
    hours: 1
actions:
  - action: homeassistant.update_entity
    target:
      entity_id:
        - cover.family_right
        - cover.family_left
        - cover.kitchen_roller
```
