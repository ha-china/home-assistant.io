---
description: 将 pyLoad 下载管理器与 Home Assistant 集成的说明。
ha_release: 0.58
ha_domain: pyload
---

[**pyLoad**](https://pyload.net/) {% term integration %} 集成让您可以直接在 Home Assistant 中监控下载。此集成提供多种传感器来跟踪您的下载活动，并允许基于传感器信息创建自动化，同时还提供按钮和开关控件，用于执行中止下载和管理文件重启等特定任务。

## 关于 pyLoad

**pyLoad** 是一款开源下载管理器，专为家庭服务器、NAS 系统和路由器等常开设备设计。它支持多种文件托管服务、容器格式和 Web 标准，可实现完全自动化的无人值守下载。凭借其 Web 界面，pyLoad 允许从任何设备轻松进行远程管理。

## 如何使用此集成

**pyLoad** 集成允许您直接从 Home Assistant 监控和控制下载。以下是一些使用方式：

- **跟踪活动下载** – 当所有下载完成或队列为空时发送通知。
- **剩余空间警报** – 设置自动化，在磁盘空间不足时提醒您，确保下载不会因存储问题而失败。
- **暂停下载** – 在流媒体播放或游戏时自动暂停下载以避免带宽拥塞，稍后再恢复。

## 前提条件

要设置 pyLoad 集成，您必须在家庭服务器、NAS 或其他设备上运行一个 pyLoad 实例。建议使用常开设备。请确保 pyLoad 的 Web 界面可供 Home Assistant 访问。

如果您尚未设置 pyLoad，一个简单的启动方法是安装 [pyLoad-ng app for Home Assistant](https://github.com/tr4nt0r/pyload-ng)。

- 在 Home Assistant 的设置过程中，您将需要：
  - pyLoad 账户凭据 – 用于向 pyLoad 进行身份验证的有效*用户名*和*密码*。
  - pyLoad Web 界面的完整 URL，包括协议（HTTP 或 HTTPS）、主机名或 IP 地址、端口（pyLoad 默认使用 8000），以及适用的路径前缀。

{% note %}

用于集成的账户必须是管理员账户，或至少具有以下权限：`DELETE`、`STATUS`、`LIST` 和 `MODIFY`。您可以在 pyLoad Web 界面的 **Settings -> Users** 下设置和管理用户及权限。

{% endnote %}

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
URL:
  description: "pyLoad Web 界面的完整 URL，包括协议（HTTP 或 HTTPS）、主机名或 IP 地址、端口，以及适用的路径前缀。示例：`https://example.com:8000/path`"
Verify SSL certificate:
  description: "如果勾选，将验证 SSL 证书以确保连接安全。"
API key:
  description: "用于向 pyLoad API 进行身份验证的 API 密钥。"
Username [Deprecated]:
  description: "用于访问 pyLoad 实例的用户名。pyLoad 0.5.0b3.dev97 或更高版本不再支持。"
Password [Deprecated]:
  description: "与 pyLoad 账户关联的密码。pyLoad 0.5.0b3.dev97 或更高版本不再支持。"
{% endconfiguration_basic %}

## 传感器

- **Speed**：监控当前下载速度。
- **Active downloads**：指示 pyLoad 正在主动下载的文件数量
- **Downloads in queue**：显示当前队列中的下载数量。
- **Finished downloads**：指示已完成的下载数量。
- **Free space**：显示下载目录中的可用磁盘空间。

## 按钮

- **Abort all running downloads**：中止所有当前正在运行的下载。
- **Delete finished files/packages**：删除所有已完成的文件和包。
- **Restart all failed files/packages**：重启所有失败的下载。
- **Restart pyLoad core**：重启 pyLoad 核心。

## 开关

- **Pause/Resume Queue**：暂停或恢复下载队列。暂停时，活动下载将继续，但队列中的新下载不会开始。
- **Auto-reconnect**：如果已配置，则使 pyLoad 能够自动重新连接互联网。

## 自动化

通过这些示例 {% term automations %} 开始使用。

### 磁盘空间不足时暂停下载

当您的可用磁盘空间低于 5 GB 时，此自动化将暂停新下载。

{% details "Example YAML configuration" %}

```yaml
alias: "Monitor pyLoad download queue"
description: "Pause new downloads when the disk space is low."
triggers:
  - trigger: numeric_state
    entity_id: sensor.pyload_free_space
    below: 5000000000  # Trigger when free space drops below 5 GB (in bytes)
actions:
  - action: switch.turn_off
    target:
      entity_id: switch.pyload_pause_resume_queue
  - action: notify.persistent_notification
    data:
      message: "Free space is low, pausing pyLoad queue."
mode: single
```

{% enddetails %}

### 观看 Netflix 时暂停 pyLoad 下载

当您在媒体播放器上观看 Netflix 时，此自动化会暂停所有活动的 pyLoad 下载。

{% details "Example YAML configuration" %}

```yaml
alias: "Halt pyLoad downloads when watching Netflix"
description: "Halt all pyLoad downloads when Netflix streaming starts on the media player."
triggers:
- trigger: state
  entity_id: media_player.android_tv
  to: playing
conditions:
- condition: state
  entity_id: media_player.android_tv
  attribute: app_id
  state: com.netflix.ninja
actions:
- action: button.press
  target:
    entity_id: button.pyload_abort_all_running_downloads
- action: notify.persistent_notification
  data:
    message: "pyLoad downloads have been halted because Netflix streaming started."
mode: single
```

{% enddetails %}

## 数据更新

此集成每 20 秒 {% term polling polls %} 一次您的 **pyLoad** 实例。如果您希望使用不同的更新频率，可以定义**自定义轮询间隔** — 详情请参阅[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## 已知限制

- **已暂停的下载**：当下载队列暂停时，活动下载将继续，但队列中的新下载在队列恢复之前不会开始。
- **停止所有下载**：要完全停止下载，请使用 `Abort all running downloads` 动作。`Restart failed files/packages` 动作也会恢复任何已中止的下载。

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，一旦问题再次出现，立即停止调试日志（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}
