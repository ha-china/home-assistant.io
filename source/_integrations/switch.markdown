---
description: 关于如何在 Home Assistant 中设置开关的说明。
ha_release: 0.7
ha_domain: switch
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

**开关**（Switch）{% term integration %} 管理开关实体（entity）的状态，并允许您控制它们。

- 为您的每个开关维护一个状态。
- 注册 `switch.turn_on`、`switch.turn_off` 和 `switch.toggle` 动作来控制开关。

{% include integrations/building_block_integration.md %}

## 开关状态

开关实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储该状态时的形式。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **开启**（`on`）：开关已打开。
- **关闭**（`off`）：开关已关闭。

此外，实体还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类型

设备类型（device class）告诉 Home Assistant 一个开关是否控制电源插座。Home Assistant 使用设备类型来选择图标。Google Home、Alexa 和 Apple Home 使用设备类型将插座显示为插座或智能插头。

提供该开关的集成会设置设备类型。

### 自动化和模板中的设备类型

- 自动化：设备类型不会改变开关在自动化中的工作方式。
- 模板：设备类型是实体的 `device_class` 属性。请使用存储的值，例如 `outlet`。例如，您可以[按设备类型查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类型列表

没有设备类型的开关是通用开关，默认显示 {% icon "mdi:toggle-switch-variant" %}。

每一项都显示了您在 Home Assistant 界面中看到的名称，以及 Home Assistant 存储该设备类型时的形式。

- {% icon "mdi:power-plug" %} **插座**（`outlet`）：用于电源插座的开关。
- {% icon "mdi:toggle-switch-variant" %} **开关**（`switch`）：通用开关。

### 更改开关的设备类型

如果一个开关控制的是插座或智能插头，但显示为开关，或者相反，您可以更改其设备类型。

只有当开关具有唯一 ID 时，您才能在 UI 中更改设备类型。没有唯一 ID 的开关会在其实体设置中显示一条消息。对于此类开关，您可以通过[自定义](/home-assistant/docs/configuration/customizing-entities/#customizing-an-entity-in-yaml)在 YAML 中更改设备类型。

1. 前往 {% my entities title="**设置** > **设备与服务** > **实体**" %} 并选择该开关。
2. 在右上角，选择 **设置** {% icon "mdi:cog-outline" %}。
3. 在 **显示为** 下，选择 **开关** 或 **插座**。
   - 其他选项（例如 **灯** 或 **风扇**）不会更改设备类型。相反，Home Assistant 会创建一个该类型的新实体并隐藏该开关。详情请参阅[更改开关的设备类型](/home-assistant/integrations/switch_as_x/)。
4. 选择 **更新**。
   - 结果：开关将显示匹配的图标，除非您已为该开关设置了自定义图标。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}
