---
title: Bosch 智能摄像头
description: 关于如何将 Bosch 摄像头集成到 Home Assistant 的说明。
ha_categories:
  - security_safety.cameras
ha_release: 2026.11
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_domain: bosch_smart_camera
ha_codeowners:
  - "@mosandlt"
ha_platforms:
  - camera
  - light
  - sensor
  - switch
  - update
ha_integration_type: hub
ha_quality_scale: bronze
---

**Bosch 智能摄像头**{% term integration %}（集成）将您的 Bosch SingleKey ID 账户连接到 Home Assistant。账户中的每个摄像头都会被添加为一个摄像头实体，显示最新可用的事件图像。

## 支持的设备

以下摄像头支持通过此账户使用：

- Eyes Outdoor 摄像头
- 360° Indoor 摄像头
- Eyes Outdoor 摄像头 II
- Eyes Indoor 摄像头 II

## 前提条件

您需要一个 Bosch SingleKey ID 账户，并且该账户至少在 Bosch Smart Camera 应用中注册了一台摄像头。

{% include integrations/config_flow.md %}

您将被重定向到 Bosch 登录页面，使用您的 SingleKey ID 登录。

## 支持的功能

该集成会为账户中的每台摄像头添加一个摄像头实体。该实体显示最新可用的事件图像，例如移动侦测或人员检测事件。它不是实时图像。图像会缓存 60 秒，因此仪表盘和自动化可以频繁请求它，而不会给 Bosch 云端带来额外负担。

每台摄像头还会作为一个设备被添加，并附带其型号和固件版本。添加到账户或从账户中移除的摄像头会自动在 Home Assistant 中添加或移除。

### 隐私模式

**隐私模式**（Privacy mode）开关用于开启或关闭摄像头的隐私模式。当隐私模式开启时，摄像头不会录制或传输视频。该开关与设备的配置实体一起显示。

### Wi-Fi 信号强度

**Wi-Fi 信号强度**传感器以百分比显示摄像头连接到 Wi-Fi 网络的信号质量。它是一个诊断传感器，默认处于禁用状态。要使用它，请从摄像头的设备页面[启用该实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 固件

**固件**（Firmware）实体显示摄像头已安装的固件版本，以及是否有更新的版本可用。Bosch 会自行安装固件更新，因此您无法从 Home Assistant 启动更新。当更新正在安装时，该实体会显示其进度。

### 摄像头灯光

**摄像头灯光**（Camera light）实体用于开启和关闭 Eyes Outdoor 摄像头的灯光。灯光无法调节亮度。该实体仅针对 Eyes Outdoor 摄像头添加。

## 数据更新

该集成每 5 分钟轮询一次 Bosch 云端以获取摄像头列表。摄像头的图像仅在被请求时才会获取。

## 已知限制

### 事件图像

目前尚不支持实时视频流。摄像头实体仅显示最新可用的事件图像。没有任何事件图像的摄像头将没有图像可显示。

### 云端连接

需要云端连接。

## 故障排除

### 登录页面未返回到 Home Assistant

#### 症状

登录后，您没有被送回 Home Assistant。

#### 解决方法

1. 确保在您用于登录的同一浏览器中，[My Home Assistant](https://my.home-assistant.io/) 已配置为您实例的 URL。
2. 从{% my integrations title="**Settings** > **Devices & services**" %}重新开始设置。

### 重新登录

#### 症状

Home Assistant 显示该集成需要您重新登录。

#### 解决方法

按照提示使用您的 SingleKey ID 重新登录。摄像头及其实体将保持原样。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
