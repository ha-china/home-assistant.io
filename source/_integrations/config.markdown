---
description: 关于如何为 Home Assistant 设置配置面板的说明。
ha_release: 0.39
ha_domain: config
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**配置**（Config）{% term integration %} 用于在前端显示 **设置** 面板，以配置和管理 Home Assistant 的各个部分。

这是一个内部集成，默认启用。

**设置** 菜单提供以下面板：

### Home Assistant Link

使您能够连接到 [Home Assistant Link](https://support.nabucasa.com/hc/articles/26260474250269)，以使用安全远程访问、语音助手或用于备份的云存储等功能。

### 设备与服务

使您能够在 Home Assistant 中管理 Philips Hue 和 Sonos 等设备的集成。

### 自动化与场景

使您能够在 Home Assistant 中创建和修改自动化、场景、脚本和蓝图。

### 区域、标签与地理位置区域

使您能够根据家中物理或概念上的区域来整理实体。

### Home Assistant 应用（以前称为加载项）

使您能够安装和使用额外的独立第三方软件包。应用只能安装在 Home Assistant OS 上。

### 仪表盘

使您能够添加新的[仪表盘](/home-assistant/dashboards)并管理现有仪表盘。

### 连接

提供对设备所使用的通信协议和无线电面板的访问。根据您的设置，这包括：

- **Matter**
- **Zigbee**
- **Z-Wave**
- **KNX**
- **MQTT**
- **Thread**
- **Bluetooth**
- **Serial**
- **Infrared**
- **Radio frequency**
- **Insteon**
- **标签**，用于设置 NFC 标签和二维码

### 语音助手

使您能够创建和管理[语音助手](/home-assistant/voice_control/)。

### 人员

允许您管理谁可以访问 Home Assistant 以及他们拥有哪些配置权限。

### 系统

允许您定义系统的时区和位置等内容，还可以查看日志、创建备份或添加外部网络存储。

### 关于

允许您查看 {% my info title="version information" %}。
