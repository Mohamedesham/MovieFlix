import { NextResponse } from "next/server";

let favorites = [];

// Create fun POST 
export async function POST(req) {
  const body = await req.json();
  const { id, title, poster_path } = body;
  const newFav = { id, title, poster_path };
  favorites.push(newFav);

  return NextResponse.json({
    message: "Add to favorites",
    favorite: newFav,
  });
}

// create fun GET 

export async function GET() {
  return NextResponse.json(favorites);
}

// create fun delete 

export async function DELETE(req) {
  const { id } = await req.json();
  favorites = favorites.filter((f) => f.id !== id)
  return NextResponse.json(
    {
      message: `Removed movie ${id} from favorites`
    }
  )
}