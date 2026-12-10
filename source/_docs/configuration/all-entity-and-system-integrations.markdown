---
title: "所有实体和系统集成"
description: "搜索所有实体集成、系统集成以及不在集成列表中的其他集成页面列表，并查找每个集成的文档。"
feedback: false
related:
  - docs: /docs/configuration/entity-and-system-integrations/
    title: Entity and system integrations
  - docs: /integrations/
    title: Integrations
---
实体集成、系统集成和附加集成页面不属于[集成列表](/integrations/)。要了解它们是什么，请参阅[实体集成和系统集成](/docs/configuration/entity-and-system-integrations/)。

在以下列表中搜索，以查找实体集成、系统集成或附加集成页面的文档。

{%- assign entity_integrations = site.integrations | where: "ha_integration_type", "entity" | sort: "title" -%}
{%- assign additional_pages = site.integrations | where_exp: "item", "item.slug contains '.'" | sort: "title" -%}
{%- assign system_integrations = site.integrations | where: "ha_integration_type", "system" | sort: "title" -%}

<div class="component-search">
  <form onsubmit="event.preventDefault(); return false">
    <input type="text" name="search" id="search" class="search text-input"
      aria-label="搜索实体集成、系统集成和附加集成页面"
      placeholder="搜索实体集成、系统集成和附加页面..." />
  </form>
</div>

<div id="tf-container">
  <div class="tf-category">
    <h2 id="entity-integrations">实体集成</h2>
    <ul class="tf-list">
      {%- for integration in entity_integrations %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-category">
    <h2 id="system-integrations">系统集成</h2>
    <ul class="tf-list">
      {%- for integration in system_integrations %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-category">
    <h2 id="additional-integration-pages">附加集成页面</h2>
    <ul class="tf-list">
      {%- for integration in additional_pages %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-no-results" style="display:none">
    <div class="alert alert-note"><p class="alert-content">没有与您的搜索匹配的集成。</p></div>
  </div>
</div>

<script>
(function () {
  var searchEl = document.getElementById('search');
  var categories = document.querySelectorAll('.tf-category');
  var noResults = document.querySelector('.tf-no-results');

  function applyFilter() {
    var search = searchEl.value.toLowerCase().trim();
    var visibleCount = 0;

    categories.forEach(function (cat) {
      var catVisible = false;

      cat.querySelectorAll('.tf-item').forEach(function (row) {
        var title = row.getAttribute('data-title');
        var desc = row.getAttribute('data-desc');

        if (!search || title.indexOf(search) !== -1 || desc.indexOf(search) !== -1) {
          row.classList.remove('hidden');
          catVisible = true;
          visibleCount++;
        } else {
          row.classList.add('hidden');
        }
      });

      cat.classList.toggle('hidden', !catVisible);
    });

    noResults.style.display = visibleCount === 0 ? '' : 'none';
  }

  var debounceTimer;
  searchEl.addEventListener('input', function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilter, 200);
  });
})();
</script>
