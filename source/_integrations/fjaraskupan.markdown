---
description: 配置 fjäråskupan 集成的说明。
ha_release: 2021.9
ha_domain: fjaraskupan
---

[Fjäråskupan](https://fjaraskupan.se/) 允许您控制配备蓝牙的厨房抽油烟机。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 按钮
- 风扇
- 灯光

该集成支持控制厨房抽油烟机的风扇转速、灯光以及烹饪后定时器。

{% include integrations/config_flow.md %}

## 按钮

该集成提供了一个**重置油脂过滤器**按钮。清洁油脂过滤器后，按下该按钮以清除抽油烟机上的过滤器指示灯。

## 调试集成

如果您在使用该集成时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    homeassistant.components.fjaraskupan: debug
```
