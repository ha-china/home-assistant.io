---
description: 有关设备自动化插件的信息。
ha_release: 0.7
ha_domain: device_automation
---

**设备自动化**（Device automation）是自动化集成的一个插件，允许其他集成提供特定于设备的触发器、条件和动作。

设备自动化没有专门的配置。相反，设备自动化是作为常规自动化的一部分进行配置的。

设备自动化旨在通过 UI 进行配置。对于大多数自动化，请改用用途明确的触发器和条件，例如[门被打开](/home-assistant/triggers/door.opened/)或[灯处于开启状态](/home-assistant/conditions/light.is_on/)。它们更易于设置和阅读。仅当没有其他触发器或条件能覆盖时才使用设备自动化，例如某些遥控器上的按钮按下。

[MQTT 设备触发器](/home-assistant/integrations/device_trigger.mqtt/)通过 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery)进行设置。

## 设备触发器

[设备触发器](/home-assistant/triggers/device/)会在设备发生某些事情时启动自动化，例如遥控器上的按钮被按下。在大多数情况下，您并不需要它。请改用用途明确的触发器，例如[灯被打开](/home-assistant/triggers/light.turned_on/)。有关区别的更多信息，请参阅[设备触发器与其他触发器的区别](/home-assistant/triggers/device/#how-the-device-trigger-differs-from-other-triggers)。

{% include integrations/conditions.md %}

## 在 YAML 中使用设备自动化

如果您需要为未在 UI 中管理的自动化使用 YAML，请先在可视化自动化编辑器中创建触发器，然后从该触发器复制 YAML。有关示例，请参阅[设备触发器](/home-assistant/triggers/device/#more-examples)页面。
