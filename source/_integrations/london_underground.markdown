---
description: 在 Home Assistant 中显示伦敦地铁及地上铁线路的当前状态。
ha_release: 0.49
ha_domain: london_underground
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**London Underground** {% term integration %} 集成将显示伦敦地铁线路的状态，以及地上铁（overground）线路和 DLR。

线路可能报告的状态有 20 种：
- `Special Service`
- `Closed`
- `Suspended`
- `Part Suspended`
- `Planned Closure`
- `Part Closure`
- `Severe Delays`
- `Reduced Service`
- `Bus Service`
- `Minor Delays`
- `Good Service`
- `Part Closed`
- `Exit Only`
- `No Step Free Access`
- `Change of frequency`
- `Diverted`
- `Not Running`
- `Issues Reported`
- `No Issues`
- `Information`
- `No Service`

每条线路还有一个关联的 `Description` 属性，以自由文本描述任何问题——这有助于向用户发送通知。

{% include integrations/config_flow.md %}

{% configuration_basic %}
line:
    description: "要监控的线路列表"
{% endconfiguration_basic %}

### 自动化示例：

此自动化在 Victoria 线的状态变为某个重要状态时触发，并且恰好在通勤时间开始之前。为避免骚扰，它仅在通勤者早上在家或晚上离家时运行。

```yaml
alias: Notify Paulus if there are issues on the Victoria line
mode: single
triggers:
  - entity_id:
      - sensor.victoria
    trigger: state
  - at: "08:00:00"
    trigger: time
  - at: "16:30:00"
    trigger: time
conditions:
  - condition: not
    alias: If Victoria is NOT reporting minor delays or good service
    conditions:
      - condition: or
        conditions:
          - condition: state
            entity_id: sensor.victoria
            state: Good Service
          - condition: state
            entity_id: sensor.victoria
            state: Minor Delays
          - condition: state
            entity_id: sensor.victoria
            state: unavailable
          - condition: state
            entity_id: sensor.victoria
            state: unknown
  - condition: or
    alias: If Paulus at Home in the morning OR away in the afternoon
    conditions:
      - condition: and
        alias: If Paulus at home in the morning
        conditions:
          - condition: time
            before: "14:00:00"
            after: "07:00:00"
          - condition: state
            entity_id: person.paulus
            state: home
      - condition: and
        alias: If Paulus away in the afternoon
        conditions:
          - condition: time
            before: "19:00:00"
            after: "13:00:00"
          - condition: state
            entity_id: person.paulus
            state: home
actions:
  - data:
      title: "{{'Victoria Line: ' + states.sensor.victoria.state}}"
      message: "{{states.sensor.victoria.attributes.Description}}"
    action: notify.send_message
    target:
      entity_id: notify.my_device

```

数据由 TfL Open Data [TFL](https://api.tfl.gov.uk/) 提供。
