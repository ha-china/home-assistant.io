---
description: 在 Home Assistant 中跟踪太阳的说明。
ha_release: pre 0.7
ha_domain: sun
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**太阳（Sun）**{% term integration %} 会根据您配置的家庭位置计算与太阳相关的时间，例如日出、日落、黎明和黄昏。这意味着所有基于时间的计算和触发器都将针对您在[基本配置](/home-assistant/docs/configuration/basic/)中定义的特定位置而准确无误。

太阳{% term integration %}将使用{% my general title="在 Home Assistant 配置中设置的位置" %}来跟踪太阳是在地平线之上还是之下。太阳可以在自动化中用作[带有可选偏移量的触发器来模拟黎明/黄昏][sun_trigger]，或用作[带有可选偏移量的条件来测试太阳是否已经落下或升起][sun_condition]。

[sun_trigger]: /docs/automation/trigger/#sun-trigger
[sun_condition]: /conditions/sun/

## 默认已配置

此{% term integration %}默认已配置并安装，因此您无需自行设置，除非您已从 YAML 配置中禁用或删除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。

如果是这种情况，请按照以下步骤进行设置。

{% include integrations/config_flow.md %}

## YAML 配置

或者，您可以通过 YAML 手动配置和设置此集成。要在您的安装中启用太阳集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sun:
```

<p class='img'>
<img src='/home-assistant/images/screenshots/more-info-dialog-sun.png' />
</p>

## 自动化触发器

Home Assistant 提供了一组专用的太阳触发器，用于日出、日落、黎明、黄昏、太阳正午、太阳子夜、黄金时刻、蓝色时刻、极昼、极夜以及太阳的高度角。完整列表请参见下方的[触发器列表](#list-of-triggers)。

例如，要在日出时运行自动化，请使用 [Sunrise](/home-assistant/triggers/sun.sunrise/) 触发器。在自动化编辑器中，添加一个触发器并搜索 **Sunrise**。要在日出之前或之后运行，请在 **Offset** 下选择 **Before** 或 **After**，然后设置 **Duration**。

在 YAML 中，Sunrise 触发器如下所示：

```yaml
triggers:
  - trigger: sun.sunrise
```

### 经典太阳触发器

经典的 `sun` 触发器仍然受支持。它会在太阳升起或落下时做出反应，并带有可选的偏移量。专用触发器提供了更多太阳事件，例如黎明、黄昏和黄金时刻，并允许您在 UI 中将偏移量设置为 **Before** 或 **After**。

经典太阳触发器需要触发器类型 `sun` 和一个事件（`sunset` 或 `sunrise`）：

```yaml
triggers:
  - trigger: sun
    event: sunrise
```

以下键可用：

- **`event`**：必填。`sunrise` 或 `sunset`。
- **`offset`**：可选。相对于太阳事件的时间偏移量，以秒数或 `HH:MM:SS` 格式指定。负值使触发器在太阳事件_之前_做出反应，正值使其在_之后_做出反应。

例如，如果日出时间是 06:00，而您设置了 `offset: "-01:00:00"`，则自动化将在 05:00 运行。使用 `offset: "01:00:00"` 时，它将在 07:00 运行。同样的规则也适用于日落。

{% tip %}

由于晨昏蒙影的持续时间全年都在变化，固定的偏移量并不总是在黎明或黄昏前后触发自动化的最佳方式。要获得更精确的黎明或黄昏自动化，请使用 [Dawn](/home-assistant/triggers/sun.dawn/) 或 [Dusk](/home-assistant/triggers/sun.dusk/) 触发器，您可以在其中选择 **Twilight type**。要在太阳达到特定角度时做出反应，请使用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/) 触发器。

{% endtip %}

### 太阳高度角触发器

太阳高度角是太阳与地平线之间的角度。要在太阳达到特定角度时运行自动化，请使用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/) 触发器。要对每次高度角更新做出反应，请改用 [Sun elevation changed](/home-assistant/triggers/sun.elevation_changed/) 触发器。

这对于黎明或黄昏前后的自动化非常有用，因为晨昏蒙影的长度在一年中会发生变化。`0` 度到 `-6` 度之间的值常用于晨昏蒙影。例如，`-4` 度可以作为打开室外照明的实用参考点。

{% example %}
trigger: |
  trigger: sun.elevation_crossed_threshold
  options:
    threshold:
      type: below
      value:
        number: -4
{% endexample %}

### 维护实体 `sun.sun`

| 可能的状态      | 描述                       |
| --------------- | ---------------------------------- |
| `above_horizon` | 当太阳位于地平线之上时。 |
| `below_horizon` | 当太阳位于地平线之下时。 |

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

## 传感器

为了向后兼容，这些传感器也可以作为 `sun.sun` 实体的属性使用。

| 传感器        | 描述                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Next rising   | 下一次太阳升起的日期和时间（UTC）。                                                                         |
| Next setting  | 下一次太阳落下的日期和时间（UTC）。                                                                        |
| Next dawn     | 下一次黎明的日期和时间（UTC）。                                                                               |
| Next dusk     | 下一次黄昏的日期和时间（UTC）。                                                                               |
| Next noon     | 下一次太阳正午的日期和时间（UTC）。                                                                         |
| Next midnight | 下一次太阳子夜的日期和时间（UTC）。                                                                     |
| Elevation     | 太阳高度角。这是太阳与地平线之间的角度。负值表示太阳位于地平线之下。 |
| Azimuth       | 太阳方位角。该角度从正北方向顺时针显示。                                                                |

## 二进制传感器

为了向后兼容，这些二进制传感器也可以作为 `sun.sun` 实体的属性使用。

| 传感器        | 描述                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Solar rising  | 当太阳正在升起时（在太阳子夜之后、太阳正午之前）为 `on`。                                    |
