---
description: 从 Home Assistant 控制 Supervisor 应用和操作系统
ha_release: 0.42
ha_domain: hassio
---

**Home Assistant Supervisor** {% term integration %} 集成允许您从 Home Assistant 监控和控制 Supervisor 应用及操作系统。
如果您运行的是 {% term "Home Assistant Operating System" %}，则此集成已预先安装。它无法安装在 {% term "Home Assistant Container" %} 上。

## 传感器实体

对于每个已安装的应用，以下传感器可用：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Version | 否 | 应用的当前版本
| Newest Version | 否 | 当前可用的应用最新版本
| CPU Percent| 否 | 应用的 CPU 百分比使用率
| Memory Percent| 否 | 应用的内存（RAM）百分比使用率

对于 Home Assistant OS，以下传感器可用：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Version | 否 | Home Assistant OS 的当前版本
| Newest Version | 否 | 当前可用的 Home Assistant OS 最新版本

对于 Home Assistant Core，以下传感器可用：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| CPU Percent| 否 | 核心的 CPU 百分比使用率
| Memory Percent| 否 | 核心的内存（RAM）百分比使用率

对于 Home Assistant Supervisor，以下传感器可用：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| CPU Percent| 否 | Supervisor 的 CPU 百分比使用率
| Memory Percent| 否 | Supervisor 的内存（RAM）百分比使用率

对于 Home Assistant Host，以下传感器可用：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| OS Agent Version | 否 | 已安装的 OS Agent 版本
| Apparmor Version | 否 | apparmor 的版本
| Disk Free | 否 | 设备上的剩余空间（GB）
| Disk Total | 否 | 设备上的总空间（GB）
| Disk Used | 否 | 设备上的已用空间（GB）
| Disk Lifetime | 否 | 存储您数据的磁盘已使用寿命的估计百分比，从 0（全新）到 100（估计寿命已到）。仅 NVMe 和 eMMC 磁盘会报告此值

## 二进制传感器实体

对于每个已安装的应用，Supervisor 提供以下二进制传感器：

（这些实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，必须重新启用才能显示）

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Update Available | 否 | 此应用是否有可用更新（已弃用，请改用更新实体。）
| Running | 否 | 应用是否正在运行。

对于每个网络存储，Supervisor 提供以下二进制传感器：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Connected | 否 | 网络存储是否已连接并正常工作。

对于 Home Assistant OS，Supervisor 提供以下二进制传感器：

| 传感器 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Update Available | 否 | 操作系统是否有可用更新

## 开关实体

对于每个已安装的应用，以下开关可用：

| 开关 | 默认启用 | 描述 |
| ------- | ------------------ | ----------- |
| Running | 否 | 显示应用是否正在运行，并允许您根据其当前状态启动或停止该应用。 |

## 更新实体

对于您所有已安装的应用、Home Assistant Core、Home Assistant Supervisor，以及 Home Assistant Operating System（如果您正在运行它），此集成将提供[更新](/home-assistant/integrations/update)实体，提供有关待处理更新的信息，并允许您更新到这些版本。

{% include integrations/actions.md %}
