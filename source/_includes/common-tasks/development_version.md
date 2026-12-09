### 运行开发版本

如果你想始终使用最前沿的 Home Assistant Core 开发分支，可以升级到 `dev`。

{% caution %}
`dev` 分支很可能不稳定。潜在后果包括数据丢失和实例损坏。
{% endcaution %}

{% if page.installation == "os" %}

1. 加入 dev 频道。

    ```bash
    ha supervisor options --channel dev
    ```

2. 重新加载 {% term "Home Assistant Supervisor" %}。

    ```bash
    ha supervisor reload
    ```

3. 将 {% term "Home Assistant Core" %} 更新到最新的 dev 版本。

    ```bash
    ha core update --backup
    ```

    _这里的_ `--backup` _参数可确保你对当前设置进行部分备份，以备需要降级时使用。_

{% elsif page.installation == "container" %}

```bash
docker pull {{ site.installation.container }}:dev
```

**[然后你需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

{% endif %}
