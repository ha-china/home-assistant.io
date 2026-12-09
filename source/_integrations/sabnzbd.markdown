---
description: 将 SABnzbd 与 Home Assistant 集成的说明。
ha_release: 0.7
ha_domain: sabnzbd
---

**SABnzbd** {% term integration %} 允许您在 Home Assistant 中通过 [SABnzbd](https://sabnzbd.org) 监控和控制您的下载，并根据下载状态和活动设置自动化。

SABnzbd 是一款流行的新闻组二进制下载器，可自动完成从 Usenet 下载、校验、修复和解压文件的过程。通过此集成，您可以创建响应下载活动的智能家居自动化、监控磁盘空间，以及远程控制您的下载。

## 使用场景

以下是使用 SABnzbd 集成的一些实用方式：

- 下载完成通知：下载完成时在手机或智能显示屏上收到通知。
- 带宽管理：在网络使用高峰时段或流媒体服务运行时自动暂停下载。
- 磁盘空间监控：当下载驱动器空间不足时设置提醒。
- 智能调度：在网络更快或更便宜的非高峰时段自动开始下载。
- 家庭影院集成：电影之夜开始时暂停下载，以确保流畅播放。
- 安全监控：当 SABnzbd 离线或无法访问时收到警报。

## 前提条件

您需要从 SABnzbd 实例中获取 API 密钥来配置此集成：

1. 进入您的 SABnzbd 网页界面。
2. 选择 *Config** {% icon "mdi:settings" %}，然后选择 **General**。
3. 在 **Security** 下复制您的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
    description: "SABnzbd 服务器的完整 URL（包括端口）。例如：`http://localhost:8080`，如果您使用的是 Home Assistant 的 SABnzbd 应用，则为 `http://a02368d7-sabnzbd:8080`。"
API key:
    description: "SABnzbd 服务器的 API 密钥。您可以在 SABnzbd 网页界面的 **Config** {% icon "mdi:settings" %}（右上角）> **General** > **Security** 下找到它。"
{% endconfiguration_basic %}

## 支持的功能

### 二进制传感器（binary sensor）

- **Warnings**：指示 SABnzbd 是否有任何警告（例如，磁盘空间不足、下载错误）

### 按钮（button）

- **Pause**：暂停所有下载
- **Resume**：恢复已暂停的下载

### 传感器（sensor）

此集成创建以下传感器来监控您的 SABnzbd 实例：

- **Status**：SABnzbd 的当前状态（例如 Idle、Downloading 或 Paused）
- **Speed**：当前下载速度（MB/s）
- **Queue**：下载队列的总大小（GB）
- **Left**：下载队列的剩余大小（GB）
- **Disk**：SABnzbd 下载位置的总磁盘大小（GB）
- **Disk free**：SABnzbd 下载位置的可用磁盘空间（GB）
- **Queue count**：下载队列中的项目数量
- **Total**：自 SABnzbd 上次重启以来下载的总 GB 数

### 数字（number）

- **Speed limit**：设置下载速度限制（以配置的最大速度的百分比表示）。

## 示例

### 基本下载监控自动化

当下载完成时，此自动化会发送通知：

```yaml
- alias: "SABnzbd download complete"
  triggers:
    - trigger: state
      entity_id: sensor.sabnzbd_status
      to: "Idle"
      from: "Downloading"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Download Complete"
        message: "SABnzbd has finished downloading and extracting files"
```

### 磁盘空间警告

当您的下载驱动器空间不足时收到通知：

```yaml
- alias: "SABnzbd low disk space warning"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.sabnzbd_disk_free
      below: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Low Disk Space"
        message: "Download drive has less than {{ states('sensor.sabnzbd_disk_free') }} GB free"
        data:
          priority: high
```

### 流媒体播放期间的带宽管理

当您的媒体播放器处于活动状态时自动暂停下载：

```yaml
- alias: "Pause downloads during movie time"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_tv
      to: "playing"
  conditions:
    - condition: state
      entity_id: sensor.sabnzbd_status
      state: "Downloading"
  actions:
    - action: button.press
      target:
        entity_id: button.sabnzbd_pause
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Downloads paused for movie time"

- alias: "Resume downloads after movie time"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_tv
      from: "playing"
      for: "00:05:00"
  conditions:
    - condition: state
      entity_id: sensor.sabnzbd_status
      state: "Paused"
  actions:
    - action: button.press
      target:
        entity_id: button.sabnzbd_resume
```

### 带速度限制的智能调度

在高峰时段降低下载速度，并在非高峰时段提高速度：

```yaml
- alias: "SABnzbd peak hours speed limit"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: number.set_value
      target:
        entity_id: number.sabnzbd_speed_limit
      data:
        value: 30

- alias: "SABnzbd off-peak full speed"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: number.set_value
      target:
        entity_id: number.sabnzbd_speed_limit
      data:
        value: 100
```

### 仪表盘卡片示例

为您的仪表盘创建一个全面的 SABnzbd 监控卡片：

```yaml
type: entities
title: SABnzbd Downloads
entities:
  - entity: sensor.sabnzbd_status
    name: Status
  - entity: sensor.sabnzbd_speed
    name: Download speed
  - entity: sensor.sabnzbd_queue_count
    name: Items in queue
  - entity: sensor.sabnzbd_left
    name: Remaining
  - type: divider
  - entity: button.sabnzbd_pause
    name: Pause downloads
  - entity: button.sabnzbd_resume
    name: Resume downloads
  - type: divider
  - entity: sensor.sabnzbd_disk_free
    name: Free space
  - entity: number.sabnzbd_speed_limit
    name: Speed limit
```

## 数据更新

SABnzbd 集成默认每 30 秒{% term polling "polling 轮询" %}一次来自 SABnzbd 服务器的数据。这可以近乎实时地更新下载进度、队列状态和系统信息，同时不会给您的 SABnzbd 实例带来过多负载。

## 故障排除

### 找不到 SABnzbd 或无法访问

1. 验证 SABnzbd 正在运行：检查 SABnzbd 是否正在运行，并可通过其网页界面访问。
2. 检查 URL：确保您使用的 URL 格式正确，包括端口（通常为 `http://localhost:8080`）。
3. 测试 API 密钥：通过在 SABnzbd 网页界面中进行比对，验证您的 API 密钥是否正确。
4. 网络连接：如果 SABnzbd 位于另一台设备上，请确保 Home Assistant 可以通过网络访问它
5. 防火墙设置：检查您的防火墙是否允许连接到 SABnzbd 的端口。
6. 启用调试日志：临时为 SABnzbd 集成启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，以获取更详细的错误信息。

### SABnzbd 应用特定问题

如果您使用的是 Home Assistant 的 SABnzbd 应用（以前称为附加组件（add-on））：

1. 使用内部 URL：使用 `http://a02368d7-sabnzbd:8080` 而不是 `localhost`。
2. 检查应用日志：查看 SABnzbd 应用日志中是否有任何错误信息。
3. 应用配置：确保应用已正确配置并启动。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
