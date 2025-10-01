import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { addListSchema } from "@/helpers/manageListValidation";
import { ZodError } from 'zod';
import { activeListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { Op } from "sequelize";

// type for the category object
interface Category {
  name?: string;
  user_id: string;
  id?: number;
}
const ItemModel = db.item;
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();  
    // Validate request body using Zod
    const parsedBody = addListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { name, user_id  } = parsedBody.data;
    if (name === "Favourites") {
      const details = 
      [{ message: "Category with this name already exists."}];
      return NextResponse.json(
        safeJsonResponse(
        { details, status: 400 },
        true)
      );
    }
        // limit for list
        const checkListCount = await db.category.count({
            where: {
              user_id,
              banner: dbBanner,
              name: {
                [Op.ne]: "Favourites",
              },
            }
        })
        if(checkListCount >= 20) {
          const details = 
          [{ message: "Maximum limit is 20 for a list."}];
          return NextResponse.json(
            safeJsonResponse(
            { details, status: 400 },
            true)
          ); 
        }

        // Check if the category already exists for this user
        const existingCategoryCount = await db.category.count({
          where: { user_id, name, banner: dbBanner },
        });

        // If the category exists, return a message indicating it's already added
        if (existingCategoryCount > 0) {
          const details = 
            [{ message: "List with this name already exists."}];
          return NextResponse.json(
            safeJsonResponse(
              { details, status: 400 }
              , true)
          );
        }
        else {
        // If the category doesn't exist, set isActive to 1
        let isActive = 0;
        const activeListCount = await db.category.count({
          where: { user_id, is_active: 1,  banner: dbBanner },
        });
        if(activeListCount  == 0){
          isActive = 1;
        }
        const categoryData = {
          name,
          user_id,
          is_active: isActive,
          banner: dbBanner
        };

        const newCategory = await db.category.create(categoryData);
        return NextResponse.json(safeJsonResponse(
          { data: newCategory} , true )
        );
      } 
  } catch (error) {
    console.log('error', error)
    const details = [{ message: "An error occurred while adding the category.", error}];
    return NextResponse.json(safeJsonResponse(
      { details, status: 400 }
          , true)
    );
  }
})
// export async function PUT(req: NextRequest) {
  export const PUT = withGigyaAuthToken( async (req: NextRequest) => {

  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = activeListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { id,user_id } = parsedBody.data;

      // Check if the category already exists for this user
      const existingCategoryCount = await db.category.findOne({
        where: { user_id, id, banner: dbBanner},
      });
      // If the category exists, return a message indicating it's already added
      if (existingCategoryCount &&  existingCategoryCount?.name != "Favourites") {
        const existingActive = await db.category.findOne({
          where: { user_id, is_active: 1, banner: dbBanner },
        });
        if(existingActive) {
          await db.category.update(
            { is_active : 0},
            {
            where: {
              user_id, is_active: 1, banner: dbBanner
            }}
          )
        const listUpdated = await db.category.update(
          { is_active : 1},
          {
          where: {
            id: id,
            banner: dbBanner
          }}
        )

        if(listUpdated){
          const getListData = await db.category.findOne({
            where: {
              user_id,
              id,
              banner: dbBanner
            },
            include: {
              model: ItemModel,
              as: "items",
              where: {
                type: "Product",
              },
              required: false,
            },
          });
          return NextResponse.json(safeJsonResponse(
            { message: "Category swicthed successfully.",
              id,
              getListData,
              status: 200 }, true)
          );
        }else {
          const details = [{ message: "Something went wrong. Please try again."}];
          return NextResponse.json(safeJsonResponse(
            { details, status: 400 }
                , true)
          );
        }
      }
      
      } else {
        const details = [{ message: "No list found."}];
          return NextResponse.json(safeJsonResponse(
            { details, status: 400 }
                , true)
          );
      }
  
  } catch (error) {
    const details = [{ message: "An error occurred while adding the list."}];
    return NextResponse.json(safeJsonResponse(
      { details, status: 400 }
          , true)
    );
  }
})