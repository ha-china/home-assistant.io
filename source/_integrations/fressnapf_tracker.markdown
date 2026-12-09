---
description: 有关如何将 Fressnapf GPS 追踪器集成到 Home Assistant 的说明。
ha_release: 2026.1
ha_domain: fressnapf_tracker
---

**Fressnapf Tracker** {% term integration "integration 集成" %} 允许您将 [Fressnapf GPS 追踪器](https://tracker.fressnapf.de/) 集成到 Home Assistant 中。

您可以使用此集成来追踪您宠物的位置，并在 Home Assistant 中监控它们的活动。

## 支持的功能

### 实体

**Fressnapf Tracker** 集成提供以下实体。

- **设备追踪器**
  - **描述**：显示您宠物的当前位置。
- **电池**
  - **描述**：显示追踪器的当前电池电量。
- **充电状态**
  - **描述**：指示追踪器当前是否正在充电。
- **手电筒**
  - **描述**：允许您打开追踪器的手电筒，以便在黑暗中帮助找到您的宠物。
- **睡眠模式**
  - **描述**：允许您控制追踪器的睡眠模式以节省电量。
- **最后出现时间**
  - **描述**：显示追踪器最后一次被看到的时间。
- **最近出现**
  - **描述**：指示追踪器最近是否有移动。只有在此状态开启时，您才能打开**手电筒**。
- **订阅到期时间**
  - **描述**：显示追踪器的订阅到期时间。

**电池**、**充电状态**、**最后出现时间**、**最近出现**和**订阅到期时间**是诊断实体。您可以在追踪器的设备页面上的**诊断**下找到它们。
  
## 前提条件

您必须使用移动应用将追踪器添加到您的 Fressnapf Tracker 账户中。
注册时使用的手机号码随后可用于设置此集成。

在设置过程中，您将通过短信收到一个验证码以确认您的身份。

{% include integrations/config_flow.md %}

## 定义自定义轮询间隔

**Fressnapf Tracker** {% term polling "polling 每 15 分钟" %}从云端轮询一次数据。

{% include common-tasks/define_custom_polling.md %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
