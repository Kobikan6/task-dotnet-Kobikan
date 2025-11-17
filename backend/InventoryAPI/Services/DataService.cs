using InventoryAPI.Models;
using Newtonsoft.Json;

namespace InventoryAPI.Services
{
    public class DataService
    {
        private readonly string _filePath = "data.json";

        public DataModel LoadData()
        {
            if (!File.Exists(_filePath))
                return new DataModel();

            var json = File.ReadAllText(_filePath);
            return JsonConvert.DeserializeObject<DataModel>(json) ?? new DataModel();
        }

        public void SaveData(DataModel data)
        {
            var json = JsonConvert.SerializeObject(data, Formatting.Indented);
            File.WriteAllText(_filePath, json);
        }
    }

    public class DataModel
    {
        public List<Product> Products { get; set; } = new();
        public List<Category> Categories { get; set; } = new();
    }
}
