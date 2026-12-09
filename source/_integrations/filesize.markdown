---
description: 用于监控文件大小的集成。
ha_release: 0.64
ha_domain: filesize
---

**File size** {% term integration %} 用于显示文件的大小（以 MB 为单位）。

{% important %}

文件路径还必须添加到 `configuration.yaml` 中的 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

监控配置文件夹中文件的 `allowlist_external_dirs` 配置示例。

```yaml

homeassistant:
  allowlist_external_dirs:
    - "/config" # Default configuration directory

```

文件路径应为绝对路径。例如：`/config/home-assistant_v2.db` 用于监控默认数据库的大小。

{% endimportant %}

{% include integrations/config_flow.md %}
