---
description: 在 Home Assistant 中设置 Knocki 设备的说明。
ha_release: 2024.7
ha_domain: knocki
---

**Knocki** {% term integration %} 让您只需在普通表面上敲击自定义模式（例如三连击）即可触发您喜爱的自动化。

## 前提条件

- 您必须拥有一个 [Knocki 设备](https://knocki.com/)。

- 已在 **Knocki** 移动应用中完成设置流程，如下文步骤 1-7 所述。

1. 打开 Knocki 移动应用。可在 [iOS](https://apps.apple.com/app/id1238395440) 和 [Android](https://play.google.com/store/apps/details?id=com.knocki.mobileapp) 上免费下载。
2. 在应用中登录或创建一个新的 Knocki 账户。
3. 在应用的主屏幕上，选择一个 Knocki 或[添加一个 Knocki](https://support.knocki.com/hc/articles/12769368448659)。
4. 在应用的设备屏幕上，选择一个手势或[添加一个手势](https://support.knocki.com/hc/articles/360013333634)。
5. 接下来，选择[添加任务](https://support.knocki.com/hc/articles/12920956118291)选项。
6. 向下滚动任务菜单并选择 Home Assistant。
7. 按照应用内说明添加 Home Assistant 任务。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 Knocki 账户的电子邮箱地址。"
Password:
  description: "您的 Knocki 账户的密码。"
{% endconfiguration_basic %}

## 自动化示例

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，在右下角选择 **Create Automation**。
2. 选择 **Create new automation**。
3. 选择 **Add Trigger**，选择 **Entity** 作为触发器类型。
   - 搜索任务的名称（即您在 Knocki 应用中命名的名称）。选择带有该名称后缀的实体。
   - 选择 **State** 作为实体变化的类型。
4. 选择 **Add action** 并选择您希望自动化触发的任意动作。
5. 最后，通过敲击关联的手势模式来测试该动作。

## 数据更新

该集成会保持与 Knocki 云端的 WebSocket 连接，因此敲击会在发生时即时传达到 Home Assistant。它会在启动时读取您的触发器，并在您在 Knocki 应用中添加或删除触发器时更新列表。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
