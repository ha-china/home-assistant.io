---
description: 关于如何在 Home Assistant 中使用更新实体的说明。
ha_release: 2022.4
ha_domain: update
related:
  - docs: /common-tasks/general/updating/
    title: 更新 Home Assistant、应用和设备
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

更新（update）{% term entity %} 是一种实体，用于指示设备或服务是否有可用更新。这可以是任何更新，包括灯泡或路由器等设备的固件更新，或附加组件（add-on）、容器等软件更新。

{% include integrations/building_block_integration.md %}

要查看提供更新实体的 {% term integrations %} 列表，请在集成页面上选择[“更新”分类](/home-assistant/integrations/#update)。

## 更新状态

更新 {% term entity %} 的 {% term state %} 显示是否有可用更新。每一项都显示你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **有可用更新**（`on`）：有更新的版本可用。
- **已是最新**（`off`）：已安装的版本是最新版本，或者你跳过了最新版本。

此外，该实体还可能具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

以下状态属性提供了有关更新状态的更多信息：

- `title`：可用软件或固件的标题/名称。由于设备名称或实体名称可以在 Home Assistant 中更改，此标题将提供软件或固件的实际名称。
- `installed_version`：当前已安装并正在使用的版本。
- `latest_version`：可供安装的最新版本。
- `skipped_version`：如果跳过了某个版本的更新，则会设置此属性，并包含被跳过的实际版本。
- `release_summary`：可用更新的发行说明摘要。
- `release_url`：指向可用更新完整发布公告的链接。

## 安装更新

要安装、跳过或检查更新，请参阅[更新 Home Assistant、应用和设备](/home-assistant/common-tasks/general/updating/)。

## 设备类别

设备类别（device class）告诉 Home Assistant 更新是否针对设备的固件。Home Assistant 使用设备类别来选择默认名称 **固件**。

提供更新实体的集成会设置设备类别。当你使用[模板辅助元素](/home-assistant/integrations/template/)自行创建更新实体时，可以选择设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变更新实体在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。使用存储的值，例如 `firmware`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

每一项都显示你在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- 无设备类别：通用软件更新。这是默认值。
- **固件**（`firmware`）：针对设备固件的更新。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 更新自动化示例

当你想及时了解可用更新或在合适的时机采取行动时，更新实体会非常有用。以下是一些帮助你入门的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：当更新可用时发送通知

如果设备或服务有可用更新，此自动化会立即向你的手机发送通知。

- **触发器**：更新变为可用
  - **目标**：办公室路由器更新
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for notifying you about a new update" %}

{% example %}
automation: |
  alias: "Send a notification when an update becomes available"
  triggers:
    - trigger: update.became_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Update available"
        message: >
          A new update is available for the office router.
{% endexample %}

{% enddetails %}

### 自动化：在晚上安装仍然可用的更新

如果你希望在更安静的时间安装更新，此自动化会在每天晚上检查更新是否仍然可用，并开始安装。

- **触发器**：时间：21:00
- **条件**：更新可用
  - **目标**：办公室路由器更新
- **动作**：安装更新

{% details "YAML example for installing an update in the evening" %}

{% example %}
automation: |
  alias: "Install an update during the evening if it is still available"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: update.is_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: update.install
      target:
        entity_id: update.office_router_firmware
{% endexample %}

{% enddetails %}
