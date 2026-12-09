---
description: 创建和恢复 Home Assistant 安装的备份。
ha_release: 2022.4
ha_domain: backup
related:
  - docs: /common-tasks/general/backups/
    title: 备份
  - docs: /common-tasks/general/backups/#defining-backup-locations
    title: 备份位置
  - docs: /getting-started/onboarding/
    title: 引导过程中从备份恢复
  - docs: /more-info/backup-emergency-kit/
    title: 备份应急工具包
---

**Backup** {% term integration %} 集成可在所有[安装类型](/home-assistant/installation/#about-installation-types)中创建和恢复备份。

要了解如何创建和恢复备份，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份部分。

您不再需要自己创建自动化来执行备份。您可以改为[从 UI 设置自动备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)。如果您确实想自己触发备份，该集成提供了相应的动作。

{% include integrations/actions.md %}

## 恢复备份

要恢复备份，请按照[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)中描述的步骤操作。

## 事件实体

**Backup** {% term integration %} 提供**自动备份** {% term "Event entity" %}（`event.backup_automatic_backup`）。它显示 Home Assistant 创建的上一次备份的状态。尽管名称如此，它也会报告手动备份以及 Home Assistant 在更新前创建的备份。您可以在自动化中使用其属性，例如在备份失败时收到通知。要对备份的结果做出反应，请使用[**事件已接收**](/home-assistant/triggers/event.received/)触发器，并选择事件类型。

该事件实体具有以下属性：

- **事件类型**（`event_type`）：上一次备份的状态。UI 显示以下值：
  - **成功完成**（`completed`）
  - **进行中**（`in_progress`）
  - **失败**（`failed`）
- **备份阶段**（`backup_stage`）：正在运行的备份所处的阶段，例如 `home_assistant`、`addons` 或 `upload_to_agents`。当没有备份正在运行时，它没有值。
- **失败原因**（`failed_reason`）：上一次备份失败的原因。当备份没有失败时，它没有值。UI 显示以下值：
  - **备份代理错误**（`backup_agent_error`）
  - **备份代理不可达**（`backup_agent_unreachable`）
  - **备份管理器错误**（`backup_manager_error`）
  - **未找到备份**（`backup_not_found`）
  - **备份读取器/写入器错误**（`backup_reader_writer_error`）
  - **不支持下载时解密**（`decrypt_on_download_not_supported`）
  - **备份文件名无效**（`invalid_backup_filename`）
  - **多个错误**（`multiple_errors`）
  - **密码不正确**（`password_incorrect`）
  - **未知错误**（`unknown_error`）
  - **上传失败**（`upload_failed`）

**备份阶段**和**失败原因**属性不会保存在历史记录中。您只能使用它们的当前值，例如在响应备份失败的自动化中使用。

## 传感器

**Backup** {% term integration %} 提供以下传感器。

### Backup Manager 状态

备份系统正在执行的操作。该传感器具有以下状态之一：

- **空闲**：没有正在创建、接收或恢复的备份。
- **正在创建备份**
- **正在接收备份**：备份正在上传到 Home Assistant。
- **正在恢复备份**
- **已阻塞**：Home Assistant 仍在启动中。在它启动完成之前无法开始备份。

### 下一次计划自动备份

下一次计划自动备份的日期和时间。

### 上次尝试的自动备份

Home Assistant 上次尝试创建的自动备份的日期和时间，即使它失败了。

### 上次成功的自动备份

Home Assistant 上次成功创建的自动备份的日期和时间。

### 上次成功的自动备份大小

上次成功的自动备份在创建时的大小。您可以用它来跟踪备份大小随时间的变化，例如在更改备份包含的内容之后。

## 备份自动化示例

### 自动化：备份失败时收到通知

当备份失败时，向您的手机发送包含原因的通知。

- **触发器**：事件已接收
  - **目标**：自动备份（`event.backup_automatic_backup`）
  - **事件类型**：失败
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：{% raw %}`The last backup failed: {{ state_attr('event.backup_automatic_backup', 'failed_reason') }}`{% endraw %}

{% details "YAML example for getting notified when a backup fails" %}

{% example %}
automation: |
  alias: "Notify when a backup fails"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.backup_automatic_backup
      options:
        event_type:
          - failed
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Backup failed"
        message: >-
          The last backup failed:
          {{ state_attr('event.backup_automatic_backup', 'failed_reason') }}
{% endexample %}

{% enddetails %}

### 自动化：备份后关闭 NAS

如果您的备份存储在仅为备份而开启的 NAS 上，请在备份完成后将其关闭。此示例使用 [Synology DSM](/home-assistant/integrations/synology_dsm/) 集成提供的**关闭**按钮。其他 NAS 集成也可以提供类似的按钮。

- **触发器**：事件已接收
  - **目标**：自动备份（`event.backup_automatic_backup`）
  - **事件类型**：成功完成
- **动作**：按下按钮
  - **目标**：NAS 关闭（`button.nas_shut_down`）

{% details "YAML example for shutting down the NAS after a backup" %}

{% example %}
automation: |
  alias: "Shut down the NAS after a backup"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.backup_automatic_backup
      options:
        event_type:
          - completed
  actions:
    - action: button.press
      target:
        entity_id: button.nas_shut_down
{% endexample %}

{% enddetails %}
