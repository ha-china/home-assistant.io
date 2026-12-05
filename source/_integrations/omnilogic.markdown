---
description: 配置 Hayward OmniLogic 集成的说明。
ha_release: 0.116
ha_domain: omnilogic
---

[Hayward OmniLogic](https://www.hayward-pool.com/shop/en/pools/omnilogic-i-auomni--1) 智能泳池和水疗（spa）技术控制。

目前 Home Assistant 支持以下设备类型：

- ***传感器（sensor）*** - 空气温度、水温、变频泵速度、加氯机设置、盐度、pH 值和 ORP
- ***开关（switch）*** - 所有继电器、水泵（单速、双速、变速）以及基于继电器的灯具。

{% include integrations/config_flow.md %}

## 已知限制

- 当前版本仅支持传感器和开关。未来版本将加入灯具/热水器控制，用于控制 Colorlogic 灯具和泳池加热器。

## 调试集成

如果您在使用该集成时遇到问题，可以在日志中添加调试输出以帮助排查故障。

```yaml
logger:
  default: info
  logs:
    omnilogic: debug
    homeassistant.components.omnilogic: debug
