---
title: "请求同步"
action: google_assistant.request_sync
domain: google_assistant
description: "让 Google 从 Home Assistant 重新同步您的设备。"
---

使用此动作让 Google 再次从 Home Assistant 同步您的设备。同步后，Google Home 应用会显示您当前公开的设备，包括新增或移除的设备。这与说“Hey Google, sync my devices”的效果相同。

此动作适用于手动 [Google Home](/home-assistant/integrations/google_assistant/) 设置。如果您使用 Home Assistant Link，则不需要它：当您更改公开的实体（entity）时，Home Assistant Link 会自动为您与 Google 同步设备。

{% include actions/ui_header.md %}

要在自动化或脚本中请求同步：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Home: Request sync**。
6. 在自动化中，输入 **Agent user ID**。请参阅下方的选项。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Agent user ID:
  description: "需要同步其 Google 账户的 Home Assistant 用户的 ID。只有在自动化中才需要此项，因为自动化不会以特定用户身份运行。当您自己运行此动作时，将使用您自己的用户。要查找用户 ID，请前往 **Settings** > **People**，打开 **Users** 标签页，然后选择该用户。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `google_assistant.request_sync`。一个基本示例如下：

{% example %}
action: |
  action: google_assistant.request_sync
  data:
    agent_user_id: "YOUR_USER_ID"
{% endexample %}

这会让 Google 同步与该 Home Assistant 用户关联的 Google 账户的设备。

### YAML 中的选项

{% options_yaml %}
agent_user_id:
  description: 需要同步其 Google 账户的 Home Assistant 用户的 ID。仅当动作不以特定用户身份运行时才需要，例如在自动化中。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作需要在您的 Google Home YAML 配置中包含 `service_account`。否则同步将失败，并且 Home Assistant 会记录一条错误。请参阅 [Utilize device sync](/home-assistant/integrations/google_assistant/#utilize-device-sync)。
- 如果未提供 agent user ID 且动作不以用户身份运行，则不会同步任何内容，Home Assistant 会记录一条警告。
- 如果同步失败并出现错误，请参阅 Google Home 页面上的 [Troubleshooting](/home-assistant/integrations/google_assistant/#troubleshooting)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：Home Assistant 启动后与 Google 同步

当您在 YAML 配置中添加或移除设备时，可以使用 [`google_assistant.reload`](/home-assistant/actions/google_assistant.reload/) 动作，它会立即让 Google 进行同步。此自动化涵盖重启的情况：它在 Home Assistant 启动后让 Google 同步，以便 Google Home 应用显示您的设备。

- **触发器**：Home Assistant
  - **Event**：Start
- **动作**：Google Home: Request sync
  - **Agent user ID**：您的 Home Assistant 用户 ID

{% details "YAML example for syncing with Google after a restart" %}

{% example %}
automation: |
  alias: "Sync devices with Google after a restart"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: google_assistant.request_sync
      data:
        agent_user_id: "YOUR_USER_ID"
{% endexample %}

{% enddetails %}

### 自动化：添加新实体时与 Google 同步

当新实体添加到 Home Assistant 时，让 Google 进行同步，这样新设备就会显示在 Google Home 应用中，而无需说“Hey Google, sync my devices”。

- **触发器**：Manual event received
  - **Event type**：`entity_registry_updated`
  - **Event data**：`action: create`
- **动作**：Google Home: Request sync
  - **Agent user ID**：您的 Home Assistant 用户 ID

{% details "YAML example for syncing with Google when an entity is added" %}

{% example %}
automation: |
  alias: "Sync devices with Google when an entity is added"
  triggers:
    - trigger: event
      event_type: entity_registry_updated
      event_data:
        action: create
  actions:
    - action: google_assistant.request_sync
      data:
        agent_user_id: "YOUR_USER_ID"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
