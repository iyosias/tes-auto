import supabase, { supabaseUrl } from "./supabase";

export async function getCars() {
  const { data, error } = await supabase.from("cars").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cars could not be loaded");
  }

  return data;
}

export async function createCar(newCar) {
  const hasImagePath = newCar.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newCar.image.name}`.replaceAll("/", "");
  const imagePath = hasImagePath
    ? newCar.image
    : `${supabaseUrl}/storage/v1/object/public/cars-images/${imageName}`;

  // 1. Create/edit cabin
  let query = supabase.from("cars");

  // A. Create
  query = query.insert([{ ...newCar, image: imagePath }]);

  const { data, error } = await query.select().single();

  if (error) {
    console.log(error);
    throw new Error("the car could not be added");
  }

  // Upload file using standard upload
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("cars-images")
    .upload(imageName, newCar.image);

  // 3. Delete car  if there was an error uploading image
  if (storageError) {
    await supabase.from("cars").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "There was an error uploading an image. Therefore, car was not created",
    );
  }
  return data;
}

export async function editCar(newCar, id) {
  const hasImagePath = newCar.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newCar.image.name}`.replaceAll("/", "");
  const imagePath = hasImagePath
    ? newCar.image
    : `${supabaseUrl}/storage/v1/object/public/cars-images/${imageName}`;

  // 1. Create/edit cabin
  let query = supabase.from("cars");

  // // A. Create
  if (!id) query = query.insert([{ ...newCar, image: imagePath }]);

  // B. Edit
  if (id) query = query.update({ ...newCar, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.log(error);
    throw new Error("the car could not be added");
  }

  // Upload file using standard upload
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("cars-images")
    .upload(imageName, newCar.image);

  // 3. Delete car  if there was an error uploading image
  if (storageError) {
    await supabase.from("cars").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "There was an error uploading an image. Therefore, car was not created",
    );
  }
  return data;
}

export async function deleteCar(id) {
  const { error } = await supabase.from("cars").delete().eq("id", id);
  if (error) {
    console.error(error);
    throw new Error("Car could not be deleted");
  }
}
