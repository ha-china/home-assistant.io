module Jekyll
  class SitePagesGenerator < Jekyll::Generator
    def generate(site)
      all_pages = Array.new

      site.collections.each do |name, collection|
        all_pages.concat(collection.docs)
      end

      site.data["site_pages"] = all_pages
        .concat(site.pages)
        .concat(site.documents)
        .reject { |entry|
          # Collections can carry front-matter-less files (e.g. blueprint YAML)
          # that Jekyll models as StaticFile; they have no title/url metadata.
          unless entry.respond_to?(:[])
            Jekyll.logger.warn "site_pages:", "skipping non-document entry: #{entry.class} #{entry.respond_to?(:relative_path) ? entry.relative_path : entry}"
            next true
          end
          false
        }
        .map { |entry|
          [
            entry.url.to_s,
            {
              "title" => entry["title"],
              "description" => entry["description"],
              "url" => entry.url,
              "relative_path" => entry.relative_path
            }
          ] 
        }
        .to_h
    end
  end
end