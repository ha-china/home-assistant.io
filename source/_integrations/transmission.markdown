---
description: 有关如何在 Home Assistant 中集成 Transmission 的说明。
ha_release: 0.87
ha_domain: transmission
---

**Transmission** {% term integration %} 集成允许您在 Home Assistant 中监控 [Transmission](https://www.transmissionbt.com/) 的 BitTorrent 下载，并基于这些信息设置自动化。

## 前提条件

在设置 Transmission 集成之前，请确保您已具备：

1. 在您的网络中安装并运行 Transmission。
2. 您的 Transmission 实例的 IP 地址或主机名及端口。
3. 您的 Transmission 实例的用户名和密码（如果已设置）。
4. 您的 Transmission 客户端必须先配置为允许远程访问。在您的 Transmission 客户端中，导航到 **Preferences**（偏好设置）> **Remote**（远程）选项卡，然后勾选 **Allow remote access**（允许远程访问）复选框。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Transmission 实例的 IP 地址或主机名。例如：`192.168.1.100` 或 `transmission.local`。"
Path:
  description: "RPC 请求目标路径，例如 `/transmission/rpc`。"
Port:
  description: "Transmission 运行所在的端口。默认为 `9091`。"
Username:
  description: "您的 Transmission 用户名（如果已设置）。"
Password:
  description: "您的 Transmission 密码（如果已设置）。"
Uses an SSL certificate:
  description: "使用 HTTPS 连接到 Transmission RPC 接口。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Limit:
  description: "`torrent_info` 属性中列出的种子最大数量，范围为 1 到 500。默认为 10。"
Order:
  description: "`torrent_info` 属性中种子的排序方式：最旧优先（默认）、最新优先、分享率最高优先，或分享率最低优先。"
{% endconfiguration_basic %}

## 支持的功能

**Transmission** 集成提供以下传感器和开关。

### 传感器

- Transmission 守护进程的状态。
- 当前下载速度 [MB/s]。
- 当前上传速度 [MB/s]。
- 当前活跃种子数量。
- 当前暂停种子数量。
- 客户端中种子的总数。
- 当前已开始的种子数量（下载中）。
- 当前已完成的种子数量（做种中）。
- 当前会话已下载数据量 [GB]。
- 当前会话已上传数据量 [GB]。
- 总下载数据量 [GB]。
- 总上传数据量 [GB]。
- 当前会话上传/下载比率。
- 总上传/下载比率。
- 下载目录的可用磁盘空间 [GB]。

### 开关

- 用于开始/停止所有种子的开关。
- 用于启用乌龟模式（即替代速度限制）的开关。

## 事件实体

**Transmission** {% term integration %} 集成提供一个 {% term "Event entity" %}（事件实体），用于记录最近的种子事件。该实体的状态存储事件发生的时间，多个事件属性提供更多详细信息，您可以在自动化中使用这些信息。

- **状态属性**：`event_type`
  - **描述**：最近的种子事件的类型。可能的状态为 Started（已开始）、Downloaded（已下载）和 Removed（已移除）。

- **状态属性**：`name`
  - **描述**：种子的文件名。

- **状态属性**：`id`
  - **描述**：种子在 **Transmission** 中的 ID。

- **状态属性**：`download_path`
  - **描述**：种子内容下载到的路径。

- **状态属性**：`labels`
  - **描述**：添加到种子的标签列表。

### 使用示例

当种子下载完成时创建持久通知。

```yaml
alias: Transmission torrent downloaded event
description: "Notify when a torrent is downloaded"
triggers:
  - trigger: state
    entity_id:
      - event.transmission_torrent
    not_from:
      - unavailable
conditions:
  - condition: state
    entity_id: event.transmission_torrent
    attribute: event_type
    state: "downloaded"
actions:
  - action: persistent_notification.create
    data:
      message: >
        {{ state_attr(trigger.entity_id, 'name') }} was downloaded
mode: single
```

## 事件自动化

Transmission 集成会持续监控目标客户端中种子的状态。一旦种子开始或完成，就会在 Home Assistant 总线上触发一个事件，其中包含种子的名称、ID 和标签，可用于自动化。

可能的事件有：

- `transmission_downloaded_torrent`
- `transmission_started_torrent`
- `transmission_removed_torrent`

事件中包含已开始或已完成的种子的名称，以及文件下载到的路径（如 Transmission 用户界面中所示）。

以下是一个自动化示例：在下载成功时发送通知，并且如果种子带有 Remove 标签，则将其从客户端中移除：

```yaml
alias: Transmission download complete
description: "Notify on download complete and remove if label set"
triggers:
  - trigger: event
    event_type: transmission_downloaded_torrent
actions:
  - action: notify.persistent_notification
    metadata: {}
    data:
      message: >-
        {{trigger.event.data.name}} downloaded to
        {{trigger.event.data.download_path}} with labels
        {{trigger.event.data.labels}}
  - if:
      - condition: template
        value_template: "{{ 'Remove' in trigger.event.data.labels }}"
    then:
      - action: transmission.remove_torrent
        data:
          delete_data: false
          entry_id: YOUR_TRANSMISSION_ENTRY_ID
          id: "{{trigger.event.data.id}}"
```

{% include integrations/actions.md %}

## 模板

### 属性 `torrent_info`

所有 `*_torrents` 传感器，例如 `sensor.transmission_total_torrents` 或 `sensor.transmission_started_torrents`，都有一个状态属性 `torrent_info`，其中包含当前处于相应状态的种子的信息。您可以在 {% my tools_states title="**Settings** > **Tools** > **States**" %} > `sensor.transmission_total_torrents` > **Attributes**（属性）中查看此信息，或者在仪表盘中添加一张 [Markdown 卡片](/home-assistant/dashboards/markdown/) 并使用以下代码：

```yaml
content: >
  {% set payload = state_attr('sensor.transmission_total_torrents', 'torrent_info') %}

  {% for torrent in payload.items() %} {% set name = torrent[0] %} {% set data = torrent[1] %}

  {{ name|truncate(20) }} is {{ data.percent_done }}% complete, with {{ data.ratio }} ratio, {{ data.eta }} remaining {% endfor %}
type: markdown
```

## 数据更新

该集成每 2 分钟{% term polling "polling 轮询" %}一次 Transmission 服务器。

## 移除集成

此集成遵循标准的集成移除流程。移除后，您的 Transmission 实例将继续以其当前配置运行。

{% include integrations/remove_device_service.md %}
