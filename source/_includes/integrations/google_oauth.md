{% capture name %}{{ include.name | default: page.title }}{% endcapture %}
{% capture domain %}{{ include.domain | default: page.ha_domain }}{% endcapture %}
{% capture api %}{{ include.api | default: page.api }}{% endcapture %}
{% capture api_link %}{{ include.api_link | default: page.api_link }}{% endcapture %}
{% capture title %}{{ include.title | default: page.title }}{% endcapture %}

集成设置接下来会指导你输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 {{ title }}。

{% details "OAuth and device authorization steps" %}

1. 继续执行选择你想要授权的账户的步骤。

2. **注意**：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。

3. 现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。

4. 页面此时将显示**是否将账户链接到 Home Assistant？**，请记下**你的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切看起来正常，请选择**链接账户**。

5. 你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的**成功！**消息。

{% enddetails %}
