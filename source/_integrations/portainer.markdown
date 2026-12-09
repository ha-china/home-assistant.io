---
description: 有关如何将 Portainer 与 Home Assistant 集成的说明。
ha_release: '2025.10'
ha_domain: portainer
---

**Portainer** {% term integration %} 用作 [Portainer API](https://docs.portainer.io/api) 的接口。
Portainer 是一个轻量级管理 UI，可让您轻松管理 Docker 容器、镜像、网络和卷。它适用于每个 Docker 主机或 Swarm 集群。

Portainer API 提供了一种管理 Docker 容器、镜像、网络和卷的方式。它允许您以编程方式与 Docker 主机或 Swarm 集群进行交互。

## 前提条件

在 Home Assistant 中配置 Portainer 之前，您需要准备以下几项：

- 已安装 Portainer，并拥有一个具有管理员权限的 Portainer 用户。
- 一个访问令牌（access token）。

按照以下步骤创建 Portainer 访问令牌：

1. 登录您的 Portainer 实例。
2. 按照 [Portainer 文档](https://docs.portainer.io/api/access)中的步骤创建访问令牌。
3. 复制生成的访问令牌并将其保存在安全的地方，后续步骤中会用到它。

{% include integrations/config_flow.md %}

## 支持的功能

目前 Home Assistant 中支持以下设备类型：

### 二进制传感器

- **状态**：报告容器是否正在运行。
- **内存不足**：当容器因内存耗尽而停止时报告问题。容器重新启动时会重置。

### 按钮

- **重启容器**：重启容器。
- **暂停容器**：暂停容器。
- **恢复容器**：恢复容器。
- **重建容器**：通过拉取最新的已标记镜像来重建容器。
- **拉取镜像**：下载容器配置的镜像，而不重建或重启容器，以便稍后重建时可以使用已下载的镜像。容器会继续运行旧镜像，直到被重建，因此其镜像更新在此之前保持可用。默认禁用。来自私有镜像仓库的镜像无法通过这种方式拉取；请改为重建容器。
- **清理未使用的镜像**：从端点（endpoint）中移除未使用的 Docker 镜像。
- **清理未使用的卷**：从端点中移除未使用的 Docker 卷。
- **清理构建缓存**：从端点中移除未使用的 Docker 构建缓存。
- **清理未使用的网络**：从端点中移除未被任何容器使用的 Docker 网络。默认的 Docker 网络会被保留。
- **更新堆栈（stack）**：拉取最新镜像并重新部署堆栈。从 Git 仓库部署的堆栈会从该仓库重新部署。堆栈会保留其环境变量和设置。不适用于 Kubernetes 堆栈。

### 事件

- **Docker 事件**：当 Portainer 报告 Docker 容器生命周期事件（例如 `start`、`stop`、`restart`、`die`、`pause`、`unpause`、`kill`、`oom` 或 `update`），以及容器的健康检查状态发生变化（`health_status_healthy`、`health_status_unhealthy` 或 `health_status_starting`）时触发。

### 传感器

#### 容器传感器

- **状态**：当前容器状态（例如 `running`、`exited`、`paused`）。
- **镜像**：容器所基于的 Docker 镜像。
- **CPU 使用率总计**：容器消耗的 CPU 总时间。
- **内存使用量**：容器当前的内存使用量。
- **内存使用百分比**：内存使用量占容器限制的百分比。
- **内存限制**：为容器配置的内存限制。
- **启动时间**：容器上次启动的时间。
- **重启次数**：Docker 重启容器的次数，例如由于其重启策略。
- **上次退出代码**：容器上次运行的退出代码，例如被终止时为 `137`。仅在容器未运行时报告，因为容器启动时 Docker 会将其重置为 `0`。默认禁用。

#### 端点传感器

- **Docker 版本**：主机上运行的 Docker 引擎版本。
- **API 版本**：主机上的 Docker API 版本。
- **内核版本**：主机操作系统的内核版本。
- **操作系统**：主机上运行的操作系统。
- **总内存**：主机上可用的总内存。
- **总 CPU**：主机上可用的 CPU 核心总数。
- **运行中的容器数**：当前正在运行的容器数量。
- **已停止的容器数**：已停止的容器数量。
- **已暂停的容器数**：已暂停的容器数量。
- **容器总数**：端点上的容器总数。
- **镜像数量**：Docker 镜像总数。

#### 磁盘空间传感器

这些传感器默认禁用，因为在较慢的硬件上计算它们可能需要很长时间（参见[数据更新](#data-updates)）。这也适用于现有安装：升级时，集成会禁用这些传感器。请[启用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)您需要的传感器。已启用的磁盘空间传感器每 30 分钟更新一次。

- **容器磁盘使用总量**：容器使用的磁盘空间总量。
- **容器磁盘可回收空间**：未运行的容器使用的磁盘空间。
- **镜像磁盘使用总量**：镜像使用的磁盘空间总量。
- **镜像磁盘可回收空间**：没有任何容器使用的镜像所占用的磁盘空间。
- **卷磁盘使用总量**：卷使用的磁盘空间总量。
- **卷大小**：单个卷使用的磁盘空间。对于其驱动程序不报告大小的卷，此值未知。

#### 堆栈传感器

- **状态**：堆栈是 `active` 还是 `inactive`。
- **类型**：堆栈类型：`Compose`、`Swarm` 或 `Kubernetes`。
- **容器数量**：属于该堆栈的容器数量。
- **上次部署时间**：堆栈上次部署或更新的时间，包括重新部署和 Git 自动更新。对于从未更新过的堆栈，这是其创建时间。

### 开关

- **容器**：启动或停止单个 Docker 容器。
- **堆栈**：启动或停止堆栈中的所有容器。

### 更新

- **镜像更新可用**：显示容器是否有更新的镜像可用。安装更新会拉取最新镜像（显示其下载进度），然后用它重建容器。对于来自私有镜像仓库的镜像，Portainer 会自行拉取镜像，且不显示进度。
- **更新**：显示正在运行的 Portainer 版本和最新版本，并带有指向其发行说明的链接。Portainer 本身无法从 Home Assistant 更新。

{% include integrations/actions.md %}

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用 Portainer 集成。这些示例只是一个起点，您可以将其作为灵感来创建自己的自动化。

### 容器宕机时通知

以下示例在容器宕机时向您的移动设备发送通知。

```yaml
automation:
  - alias: "Container went down"
    triggers:
      - trigger: state
        entity_id:
          - sensor.container_state
        to:
          - exited

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Container alert"
          message: "Container went down!"
```


## 支持的设备

该集成会为 Portainer 服务器创建一个设备，并为每个 Portainer 端点（Docker 主机）创建一个设备。容器和堆栈作为子设备显示在其端点之下。如果容器属于某个堆栈，则它嵌套在该堆栈之下。

### Portainer 服务器

Portainer 实例本身是一个设备，为 Portainer 提供**更新**实体。

### 端点

由 Portainer 管理的每个 Docker 主机都表示为一个端点设备，提供主机级信息，例如 Docker 版本、内存、CPU 和容器数量。

### 容器

每个 Docker 容器都是其端点或堆栈下的子设备。容器设备提供资源使用传感器、状态二进制传感器、重启按钮以及用于启动或停止容器的开关。

### 堆栈

每个 Docker Compose 或 Swarm 堆栈都是其端点下的子设备。堆栈设备提供状态传感器、类型传感器、容器数量传感器、上次部署时间传感器、用于启动或停止整个堆栈的开关，以及用于更新它的按钮。

Docker API 引擎版本需要等于或高于 1.44。旧版本已被[弃用](https://docs.docker.com/reference/api/engine/#deprecated-api-versions)。

## 数据更新

该集成通常每 60 秒更新一次。Portainer 版本每 6 小时检查一次，因为 Portainer 每次检查都会在 GitHub 上查询最新版本。有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。

[磁盘空间传感器](#disk-space-sensors)每 30 分钟更新一次，且仅针对至少启用了其中一个传感器的端点进行更新。为了计算它们，Docker 会累加每个卷中的每个文件，这在较慢的硬件上可能需要几分钟。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

## 已知限制

目前，该集成不支持堆栈或边缘计算（Edge computing）。

## 故障排除

{% details "传感器不可用或集成超时" %}

### 症状：集成更新时超时

集成更新失败，或者您在日志中看到超时错误，例如：

- `Timed out fetching DF data for endpoint`
- `Timeout fetching portainer data`

#### 描述

Docker 通过累加每个卷中的每个文件来计算磁盘空间传感器。在磁盘较慢的低端硬件（例如 Raspberry Pi）上，这可能耗时过长从而导致超时。

#### 解决方法

1. [禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)该端点的[磁盘空间传感器](#disk-space-sensors)。一旦全部禁用，集成将停止为该端点获取磁盘空间数据。
2. 如果超时仍然存在，请通过[设置更长的轮询间隔](#defining-a-custom-polling-interval)来减少负载。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，请考虑删除 Portainer 访问令牌。
